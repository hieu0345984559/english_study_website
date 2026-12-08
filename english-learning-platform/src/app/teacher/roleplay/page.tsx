"use client";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { Check, RefreshCw, Users } from "lucide-react";
import type { Stamps } from "@/lib/roleplay/practice";
import { Notice, Panel } from "@/components/roleplay/ui";

type StationInfo = { slug: string; zoneId: number; nameVi: string; nameEn: string };
type StudentRow = {
  id: string; name: string; email: string; stamps: Stamps; totalStamps: number; sessions: number; peekCount: number;
  avgMatch: number | null; avgPoints: number | null; lastPracticeAt: string | null;
};
type ClassRow = { id: string; name: string; code: string; students: StudentRow[]; stationStats: { slug: string; a: number; b: number; both: number }[] };
type Data = { stations: StationInfo[]; totalRoles: number; classes: ClassRow[] };

// Chuyển từ bảng tiến độ của ISC (teacher-portal.tsx), dùng lớp học sẵn có của Adaptive English.
export default function TeacherRolePlayPage() {
  const [data, setData] = useState<Data | null>(null);
  const [classId, setClassId] = useState<string>("");
  const [view, setView] = useState<"overview" | "detail">("overview");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/roleplay/classes", { cache: "no-store" });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Không tải được tiến độ nhập vai");
      setData(d);
      setClassId((cur) => (cur && d.classes.some((c: ClassRow) => c.id === cur) ? cur : d.classes[0]?.id ?? ""));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const cls = useMemo(() => data?.classes.find((c) => c.id === classId) ?? null, [data, classId]);
  const total = data?.totalRoles ?? 0;
  const stationName = (slug: string) => data?.stations.find((s) => s.slug === slug)?.nameVi ?? slug;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 md:px-6 md:py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-primary">In-School Contexts</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-ink">Tiến độ nhập vai</h1>
          <p className="mt-1 text-xs text-ink-muted md:text-sm">
            Theo dõi dấu vai A/B, số lượt luyện, mức khớp khi nói và số lần học sinh phải xem câu mẫu ở từng gian giao tiếp.
          </p>
        </div>
        <button onClick={load} disabled={loading}
          className="inline-flex items-center gap-2 rounded-sm border-2 border-line bg-white px-4 py-2 text-sm font-bold text-ink-muted hover:border-primary hover:text-primary disabled:opacity-50">
          <RefreshCw className="h-4 w-4" />Làm mới
        </button>
      </div>

      {error && <Notice>{error}</Notice>}
      {loading && !data && <p role="status" className="text-sm text-ink-muted">Đang tải…</p>}

      {data && !data.classes.length && (
        <Panel className="text-center">
          <Users className="mx-auto h-8 w-8 text-ink-light" />
          <p className="mt-3 font-bold text-ink">Bạn chưa có lớp học nào.</p>
          <p className="mt-1 text-sm text-ink-muted">Tạo lớp và mời học sinh vào lớp, tiến độ nhập vai của các em sẽ hiện ở đây.</p>
          <Link href="/teacher/classes" className="mt-4 inline-block font-bold text-primary underline">Đến Quản lý lớp</Link>
        </Panel>
      )}

      {data && cls && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm font-bold text-ink" htmlFor="rp-class">Lớp</label>
            <select id="rp-class" value={classId} onChange={(e) => setClassId(e.target.value)}
              className="rounded-sm border-2 border-line bg-white px-3 py-2 text-sm font-bold text-ink outline-none focus:border-primary">
              {data.classes.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.code} ({c.students.length} HS)</option>)}
            </select>
            <div role="tablist" className="ml-auto flex rounded-sm border-2 border-line bg-white p-1">
              {(["overview", "detail"] as const).map((v) => (
                <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-bold ${view === v ? "bg-primary text-white" : "text-ink-muted hover:text-primary"}`}>
                  {v === "overview" ? "Tổng quan" : "Chi tiết từng gian"}
                </button>
              ))}
            </div>
          </div>

          {!cls.students.length ? (
            <Panel><p className="text-sm text-ink-muted">Lớp này chưa có học sinh. Chia sẻ mã lớp <b>{cls.code}</b> để học sinh tham gia.</p></Panel>
          ) : view === "overview" ? (
            <Panel className="overflow-x-auto p-0 sm:p-0">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-line bg-canvas text-xs uppercase text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">Học sinh</th>
                    <th className="px-4 py-3">Dấu vai</th>
                    <th className="px-4 py-3">Lượt luyện</th>
                    <th className="px-4 py-3" title="Trung bình % khớp với câu mẫu của các câu đã nói/viết">Khớp TB</th>
                    <th className="px-4 py-3" title="Mỗi câu đúng hoàn toàn +25%, tối đa 100% mỗi lượt">Điểm TB</th>
                    <th className="px-4 py-3">Xem mẫu</th>
                    <th className="px-4 py-3">Lần cuối</th>
                  </tr>
                </thead>
                <tbody>
                  {cls.students.map((s) => (
                    <tr key={s.id} className="border-b border-line-subtle last:border-0">
                      <td className="px-4 py-3"><p className="font-bold text-ink">{s.name}</p><p className="text-xs text-ink-light">{s.email}</p></td>
                      <td className="px-4 py-3">
                        <p className="font-bold text-ink">{s.totalStamps}<span className="font-normal text-ink-light"> / {total}</span></p>
                        <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-pill bg-line-subtle"><div className="h-full rounded-pill bg-primary" style={{ width: `${total ? (s.totalStamps / total) * 100 : 0}%` }} /></div>
                      </td>
                      <td className="px-4 py-3 text-ink">{s.sessions}</td>
                      <td className="px-4 py-3 text-ink">{s.avgMatch === null ? "–" : `${s.avgMatch}%`}</td>
                      <td className="px-4 py-3 text-ink">{s.avgPoints === null ? "–" : `${s.avgPoints}%`}</td>
                      <td className="px-4 py-3 text-ink">{s.peekCount}</td>
                      <td className="px-4 py-3 text-xs text-ink-muted">{s.lastPracticeAt ? new Date(s.lastPracticeAt).toLocaleString("vi-VN") : "Chưa luyện"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          ) : (
            <Panel className="overflow-x-auto p-0 sm:p-0">
              <table className="text-center text-xs">
                <thead className="border-b border-line bg-canvas text-ink-muted">
                  <tr>
                    <th className="sticky left-0 z-10 bg-canvas px-4 py-3 text-left">Học sinh</th>
                    {data.stations.map((st) => (
                      <th key={st.slug} colSpan={2} className="min-w-[84px] border-l border-line px-2 py-3 font-bold" title={st.nameEn}>{st.nameVi}</th>
                    ))}
                  </tr>
                  <tr className="border-t border-line-subtle">
                    <th className="sticky left-0 z-10 bg-canvas px-4 py-1 text-left font-normal">Đủ 2 vai / tổng</th>
                    {data.stations.map((st) => {
                      const stat = cls.stationStats.find((x) => x.slug === st.slug);
                      return (
                        <Fragment key={st.slug}>
                          <th className="border-l border-line px-1 py-1 font-bold" title={`${stat?.a ?? 0} HS có vai A`}>A {stat?.a ?? 0}</th>
                          <th className="px-1 py-1 font-bold" title={`${stat?.b ?? 0} HS có vai B · ${stat?.both ?? 0} HS đủ hai vai`}>B {stat?.b ?? 0}</th>
                        </Fragment>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {cls.students.map((s) => (
                    <tr key={s.id} className="border-b border-line-subtle last:border-0">
                      <td className="sticky left-0 z-10 bg-white px-4 py-2 text-left text-sm font-bold text-ink">{s.name}</td>
                      {data.stations.map((st) => {
                        const m = s.stamps[st.slug] || [false, false];
                        return (
                          <Fragment key={st.slug}>
                            {m.map((ok, j) => (
                              <td key={j} className={j === 0 ? "border-l border-line px-1 py-2" : "px-1 py-2"}
                                title={`${s.name} · ${stationName(st.slug)} · vai ${j === 0 ? "A" : "B"}${ok ? " – đã xong" : ""}`}>
                                {ok ? <Check className="mx-auto h-4 w-4 text-success" aria-label="đã xong" /> : <span className="text-ink-light/50">·</span>}
                              </td>
                            ))}
                          </Fragment>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          )}
          <p className="text-xs leading-5 text-ink-light">
            “Khớp” đo mức học sinh nói/viết lại đúng câu mẫu (nhận dạng giọng nói của trình duyệt), không phải điểm năng lực Nói.
            Trang Tiến độ của học sinh tính mỗi lượt nhập vai là một bằng chứng hoàn thành kỹ năng Nói, không tự quy đổi thành trình độ.
          </p>
        </>
      )}
    </main>
  );
}
