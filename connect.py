#!/usr/bin/env python3
"""
Cross-platform launcher for Adaptive English (Frontend + Backend Next.js server).
Works on both Linux (Ubuntu) and Windows 11.

Usage:
    python connect.py                # Build (if needed) and start stable local server
    python connect.py --dev          # Start in Next.js dev mode (hot reload)
    python connect.py --rebuild      # Force rebuild before starting
    python connect.py --port 3010    # Use a specific port
    python connect.py --no-browser   # Start server without opening browser
"""

from __future__ import annotations

import argparse
import gzip
import json
import os
import platform
import shutil
import signal
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path


ROOT_DIR = Path(__file__).resolve().parent
APP_DIR = ROOT_DIR / "english-learning-platform"
DATA_DIR = ROOT_DIR / "data"
BUILD_META_FILE = ".adaptive_build_meta.json"


def find_exec(name: str) -> str | None:
    """Find executable cross-platform (Windows prefers .cmd/.exe)."""
    if platform.system() == "Windows":
        for candidate in (f"{name}.cmd", f"{name}.exe", name):
            found = shutil.which(candidate)
            if found:
                return found
        return None
    return shutil.which(name)


def require_tooling() -> tuple[str, str, str]:
    """Ensure node, npm, and npx are installed."""
    node = find_exec("node")
    npm = find_exec("npm")
    npx = find_exec("npx")
    if not node or not npm or not npx:
        print(
            "[ERROR] Thiếu Node.js/npm/npx. Vui lòng cài đặt Node.js (>= 20, khuyến nghị 22/24) rồi chạy lại.",
            file=sys.stderr,
        )
        sys.exit(1)
    return node, npm, npx


def check_node_version(node_cmd: str) -> int:
    """Return major Node.js version and warn if dictionary SQLite needs newer Node."""
    try:
        out = subprocess.check_output([node_cmd, "-v"], text=True, timeout=5).strip()
        major = int(out.lstrip("v").split(".")[0])
        if major < 20:
            print(f"[WARN] Phát hiện Node {out}. Khuyến nghị dùng Node >= 20 (hoặc >= 22.5 cho từ điển offline).")
        return major
    except Exception:
        return 0


def ensure_dependencies(npm_cmd: str) -> None:
    """Install npm dependencies if node_modules is missing."""
    node_modules = APP_DIR / "node_modules"
    if not node_modules.exists():
        print("[INFO] Chưa có node_modules. Đang cài đặt dependencies ('npm install')...")
        res = subprocess.run([npm_cmd, "install"], cwd=str(APP_DIR))
        if res.returncode != 0:
            print("[ERROR] 'npm install' thất bại.", file=sys.stderr)
            sys.exit(res.returncode)


def has_prisma_engine_for_current_os() -> bool:
    """Check whether Prisma client has the native query engine for this OS."""
    prisma_client_dir = APP_DIR / "node_modules" / ".prisma" / "client"
    if not prisma_client_dir.is_dir():
        return False
    files = [p.name for p in prisma_client_dir.iterdir()]
    if platform.system() == "Windows":
        return any("windows" in name and name.endswith(".node") for name in files)
    return any("windows" not in name and name.endswith(".node") for name in files)


def ensure_prisma_ready(npx_cmd: str) -> None:
    """Ensure Prisma client matches current OS and database exists."""
    if not has_prisma_engine_for_current_os():
        print(f"[INFO] Đang tạo Prisma Client cho {platform.system()}...")
        res = subprocess.run([npx_cmd, "prisma", "generate"], cwd=str(APP_DIR))
        if res.returncode != 0:
            print("[ERROR] 'npx prisma generate' thất bại.", file=sys.stderr)
            sys.exit(res.returncode)

    db_file = APP_DIR / "prisma" / "dev.db"
    if not db_file.exists():
        print("[INFO] Chưa có prisma/dev.db, đang khởi tạo schema SQLite...")
        res = subprocess.run([npx_cmd, "prisma", "db", "push"], cwd=str(APP_DIR))
        if res.returncode != 0:
            print("[ERROR] 'npx prisma db push' thất bại.", file=sys.stderr)
            sys.exit(res.returncode)


def ensure_dictionary_ready() -> None:
    """Decompress data/dictionary.db.gz once for local dictionary lookup."""
    gz_path = DATA_DIR / "dictionary.db.gz"
    db_path = DATA_DIR / "dictionary.db"
    if db_path.exists() or not gz_path.exists():
        return

    print("[INFO] Đang giải nén kho từ điển offline (chỉ thực hiện 1 lần)...")
    tmp_path = DATA_DIR / "dictionary.db.tmp"
    try:
        with gzip.open(gz_path, "rb") as src, open(tmp_path, "wb") as dst:
            shutil.copyfileobj(src, dst, length=1024 * 1024)
        os.replace(tmp_path, db_path)
        print("[OK] Đã sẵn sàng kho từ điển offline.")
    except Exception as exc:
        if tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass
        print(f"[WARN] Không thể giải nén trước dictionary.db ({exc}). App vẫn chạy bình thường.")


def newest_source_mtime() -> float:
    """Return the latest mtime among source/config files that require rebuild."""
    watch_paths = [
        APP_DIR / "src",
        APP_DIR / "next.config.js",
        APP_DIR / "package.json",
        APP_DIR / "tailwind.config.ts",
        APP_DIR / "tsconfig.json",
        APP_DIR / "prisma" / "schema.prisma",
    ]
    latest = 0.0
    for target in watch_paths:
        if target.is_file():
            latest = max(latest, target.stat().st_mtime)
        elif target.is_dir():
            for root, _, filenames in os.walk(target):
                for fname in filenames:
                    fpath = Path(root) / fname
                    try:
                        latest = max(latest, fpath.stat().st_mtime)
                    except OSError:
                        pass
    return latest


def clean_next_dir(next_dir: Path) -> None:
    """Remove .next directory safely cross-platform."""
    if next_dir.exists():
        print("[INFO] Đang dọn cache .next cũ...")
        shutil.rmtree(next_dir, ignore_errors=True)


def ensure_production_build(npm_cmd: str, npx_cmd: str, force_rebuild: bool) -> None:
    """Build Next.js app if missing, stale, or created on another OS."""
    next_dir = APP_DIR / ".next"
    build_id = next_dir / "BUILD_ID"
    meta_path = next_dir / BUILD_META_FILE

    current_os = platform.system()
    need_rebuild = force_rebuild or not build_id.exists()

    if not need_rebuild and meta_path.exists():
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            if meta.get("platform") != current_os:
                print(f"[INFO] Phát hiện bản build cũ từ {meta.get('platform')}, cần build lại cho {current_os}.")
                need_rebuild = True
        except Exception:
            need_rebuild = True
    elif not need_rebuild and not meta_path.exists():
        # Existing .next might come from dev mode or another machine without metadata
        if (next_dir / "server" / "vendor-chunks").exists():
            need_rebuild = True

    if not need_rebuild and build_id.exists():
        if newest_source_mtime() > build_id.stat().st_mtime:
            print("[INFO] Phát hiện mã nguồn mới hơn bản build, đang build lại...")
            need_rebuild = True

    if not need_rebuild:
        return

    clean_next_dir(next_dir)
    print("[INFO] Đang chạy 'npx prisma generate' & 'npm run build'...")
    gen_res = subprocess.run([npx_cmd, "prisma", "generate"], cwd=str(APP_DIR))
    if gen_res.returncode != 0:
        print("[ERROR] 'npx prisma generate' thất bại.", file=sys.stderr)
        sys.exit(gen_res.returncode)

    build_res = subprocess.run([npm_cmd, "run", "build"], cwd=str(APP_DIR))
    if build_res.returncode != 0:
        print("[ERROR] 'npm run build' thất bại.", file=sys.stderr)
        sys.exit(build_res.returncode)

    try:
        meta_path.write_text(
            json.dumps({"platform": current_os, "built_at": time.time()}, indent=2),
            encoding="utf-8",
        )
    except OSError:
        pass


def is_port_free(port: int) -> bool:
    """Verify port is free on both IPv4 loopback and wildcard/IPv6 if present."""
    # Check active listeners first via connect_ex
    for family, addr in ((socket.AF_INET, "127.0.0.1"), (socket.AF_INET6, "::1")):
        try:
            with socket.socket(family, socket.SOCK_STREAM) as s:
                s.settimeout(0.2)
                if s.connect_ex((addr, port)) == 0:
                    return False
        except OSError:
            pass

    # Try binding exclusively on 127.0.0.1
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.bind(("127.0.0.1", port))
            return True
    except OSError:
        return False


def choose_port(requested_port: int | None) -> int:
    """Pick the requested port (if free) or find an open port automatically."""
    if requested_port is not None:
        if not is_port_free(requested_port):
            print(
                f"[ERROR] Cổng {requested_port} đang bị ứng dụng khác chiếm dụng. Hãy chọn cổng khác với --port.",
                file=sys.stderr,
            )
            sys.exit(1)
        return requested_port

    candidates = [3008, 3000, *range(3100, 3200)]
    for port in candidates:
        if is_port_free(port):
            return port

    print("[ERROR] Không tìm được cổng mạng trống (3000-3199).", file=sys.stderr)
    sys.exit(1)


def wait_for_adaptive_english(
    url: str,
    proc: subprocess.Popen[bytes] | subprocess.Popen[str],
    timeout: float = 90.0,
) -> bool:
    """Wait until Adaptive English responds with HTTP 200 and expected HTML/API."""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if proc.poll() is not None:
            return False
        try:
            req = urllib.request.Request(f"{url}/", method="GET")
            with urllib.request.urlopen(req, timeout=3) as resp:
                if resp.status == 200:
                    html = resp.read(65536).decode("utf-8", errors="ignore")
                    if "Adaptive study" in html or "Small steps" in html:
                        # Also verify API route responds (401 when logged out or 200)
                        try:
                            with urllib.request.urlopen(f"{url}/api/auth/me", timeout=3) as api_resp:
                                if api_resp.status in (200, 401):
                                    return True
                        except urllib.error.HTTPError as http_err:
                            if http_err.code in (200, 401):
                                return True
        except Exception:
            pass
        time.sleep(0.5)
    return False


def terminate_process_tree(proc: subprocess.Popen[bytes] | subprocess.Popen[str]) -> None:
    """Cleanly stop Next.js server and all child processes on Linux & Windows."""
    if proc.poll() is not None:
        return
    try:
        if platform.system() == "Windows":
            subprocess.run(
                ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=5,
            )
        else:
            os.killpg(os.getpgid(proc.pid), signal.SIGTERM)
            proc.wait(timeout=5)
    except Exception:
        try:
            proc.kill()
        except Exception:
            pass


def configure_stdio() -> None:
    """Ensure UTF-8 output and immediate line flushing on both Windows 11 and Linux."""
    for stream in (sys.stdout, sys.stderr):
        reconfigure = getattr(stream, "reconfigure", None)
        if callable(reconfigure):
            try:
                reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
            except Exception:
                pass


def main() -> int:
    configure_stdio()
    parser = argparse.ArgumentParser(
        description="Khởi động trọn bộ Adaptive English (Frontend + Backend) trên Linux Ubuntu & Windows 11."
    )
    parser.add_argument(
        "--dev",
        action="store_true",
        help="Chạy chế độ Next.js dev (hot reload) thay vì local production.",
    )
    parser.add_argument(
        "--rebuild",
        action="store_true",
        help="Buộc build lại ứng dụng trước khi khởi động.",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=None,
        help="Chỉ định cổng chạy server (mặc định tự động chọn cổng trống: 3008 / 3000 / 3100+).",
    )
    parser.add_argument(
        "--no-browser",
        action="store_true",
        help="Không tự động mở trình duyệt web.",
    )
    args = parser.parse_args()

    if not APP_DIR.is_dir():
        print(f"[ERROR] Không tìm thấy thư mục ứng dụng: {APP_DIR}", file=sys.stderr)
        return 1

    node_cmd, npm_cmd, npx_cmd = require_tooling()
    check_node_version(node_cmd)
    ensure_dependencies(npm_cmd)
    ensure_prisma_ready(npx_cmd)
    ensure_dictionary_ready()

    next_bin = APP_DIR / "node_modules" / "next" / "dist" / "bin" / "next"
    if not next_bin.exists():
        print(f"[ERROR] Không tìm thấy Next.js binary tại: {next_bin}", file=sys.stderr)
        return 1

    port = choose_port(args.port)
    url = f"http://localhost:{port}"

    env = os.environ.copy()
    env["BASE_URL"] = url
    env["NEXTAUTH_URL"] = url

    if args.dev:
        # Clean .next when switching from production build or --rebuild to prevent vendor-chunks errors
        next_dir = APP_DIR / ".next"
        if args.rebuild or (next_dir / "BUILD_ID").exists():
            clean_next_dir(next_dir)
        mode_label = "Development (next dev)"
        cmd = [node_cmd, str(next_bin), "dev", "-p", str(port), "-H", "localhost"]
    else:
        ensure_production_build(npm_cmd, npx_cmd, force_rebuild=args.rebuild)
        env["NODE_ENV"] = "production"
        mode_label = "Production Local (next start)"
        cmd = [node_cmd, str(next_bin), "start", "-p", str(port), "-H", "localhost"]

    print("=" * 64)
    print(f"  Adaptive English — {mode_label}")
    print(f"  Hệ điều hành : {platform.system()} ({platform.release()})")
    print(f"  URL truy cập : {url}")
    print("  Tài khoản mẫu (nếu cần đăng nhập thử):")
    print("    - Học sinh  : student@example.com / password123")
    print("    - Giáo viên : teacher@example.com / password123")
    print("    - Quản trị  : admin@example.com   / password123")
    print("  Nhấn Ctrl+C để dừng server.")
    print("=" * 64)

    popen_kwargs: dict = {
        "cwd": str(APP_DIR),
        "env": env,
    }
    if platform.system() == "Windows":
        popen_kwargs["creationflags"] = subprocess.CREATE_NEW_PROCESS_GROUP
    else:
        popen_kwargs["start_new_session"] = True

    proc = subprocess.Popen(cmd, **popen_kwargs)

    def handle_exit_signal(signum: int, _frame: object) -> None:
        print(f"\n[INFO] Nhận tín hiệu dừng ({signum}), đang tắt server Adaptive English...")
        terminate_process_tree(proc)
        sys.exit(0)

    for sig_name in ("SIGTERM", "SIGHUP", "SIGBREAK"):
        sig = getattr(signal, sig_name, None)
        if sig is not None:
            try:
                signal.signal(sig, handle_exit_signal)
            except Exception:
                pass

    try:
        print(f"[INFO] Đang chờ Adaptive English sẵn sàng tại {url} ...")
        if wait_for_adaptive_english(url, proc, timeout=90.0):
            print(f"[OK] Website & API đã sẵn sàng tại {url}")
            if not args.no_browser:
                print(f"[INFO] Đang mở trình duyệt: {url}")
                webbrowser.open(url)
        else:
            if proc.poll() is not None:
                print(f"[ERROR] Server đã thoát sớm với mã {proc.returncode}.", file=sys.stderr)
                return proc.returncode or 1
            print(
                f"[WARN] Quá thời gian chờ phản hồi từ {url}. Hãy kiểm tra log phía trên.",
                file=sys.stderr,
            )

        return proc.wait()
    except KeyboardInterrupt:
        print("\n[INFO] Đang dừng server Adaptive English...")
        terminate_process_tree(proc)
        print("[OK] Đã dừng server.")
        return 0
    finally:
        terminate_process_tree(proc)


if __name__ == "__main__":
    sys.exit(main())
