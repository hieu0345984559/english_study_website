"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, RefreshCw, Sparkles } from "lucide-react";
import { ROLEPLAY_STATIONS, ROLEPLAY_ZONES, findStation } from "@/lib/roleplay/stations";
import type { PracticeSessionDto, Stamps } from "@/lib/roleplay/practice";
import { Notice, Panel, formatDuration, roleLetter } from "@/components/roleplay/ui";

type MeResponse = {
  stamps: Stamps;
  totalStamps: number;
  totalRoles: number;
  totalSessions: number;
  history: PracticeSessionDto[];
  recommendation: { slug: string; role: 0 | 1; reason: string } | null;
};

export default function RolePlayListPage() {
  const [me, setMe] = useState<MeResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/roleplay/me", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Không tải được tiến độ nhập vai");
      setMe(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const grouped = useMemo(
    () => ROLEPLAY_ZONES.map((z) => ({ ...z, stations: ROLEPLAY_STATIONS.filter((s) => s.zoneId === z.id) })).filter((z) => z.stations.length),
    [],
  );
  const stamps = me?.stamps ?? {};
  const rec = me?.recommendation ? findStation(me.recommendation.slug) : null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 md:px-6 md:py-10">
      <div className="border-b border-line pb-6">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-primary">In-School Contexts</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-ink">Nhập vai giao tiếp</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-muted">
          Chọn một gian giao tiếp, đọc tình huống, nhận vai A (người cung cấp dịch vụ) hoặc B (người sử dụng dịch vụ) rồi luyện theo từng bước:
          từ vựng và mẫu câu → nghe hội thoại → luyện nói mở rộng → nhập vai cùng AI. Mỗi gian cần luyện đủ cả hai vai.
        </p>
      </div>

      {error && <Notice>{error}</Notice>}

      <div className="grid gap-4 sm:grid-cols-3">
        <Panel>
          <p className="text-sm text-ink-muted">Dấu vai đã nhận</p>
          <p className="mt-1 text-3xl font-black text-ink">
            {me?.totalStamps ?? 0}<span className="text-base font-medium text-ink-light"> / {me?.totalRoles ?? ROLEPLAY_STATIONS.length * 2}</span>
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-pill bg-line-subtle">
            <div className="h-full rounded-pill bg-primary transition-all" style={{ width: `${me?.totalRoles ? (me.totalStamps / me.totalRoles) * 100 : 0}%` }} />
          </div>
        </Panel>
        <Panel>
          <p className="text-sm text-ink-muted">Tổng lượt luyện</p>
          <p className="mt-1 text-3xl font-black text-ink">{me?.totalSessions ?? 0}</p>
          <p className="mt-1 text-xs text-ink-light">Mỗi lượt được tính là một bằng chứng kỹ năng Nói trong trang Tiến độ.</p>
        </Panel>
        <Panel className="bg-primary-subtle">
          <p className="flex items-center gap-1.5 text-sm font-bold text-primary-dark"><Sparkles className="h-4 w-4" />Gợi ý tiếp theo</p>
          {loading && !me ? (
            <p className="mt-2 text-sm text-ink-muted">Đang tải…</p>
          ) : rec && me?.recommendation ? (
            <>
              <p className="mt-2 font-black text-ink">{rec.nameVi} · vai {roleLetter(me.recommendation.role)}</p>
              <p className="mt-1 text-xs leading-5 text-ink-muted">{me.recommendation.reason}</p>
              <Link href={`/student/roleplay/${rec.slug}?role=${me.recommendation.role}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                Luyện ngay <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">Bạn đã có đủ dấu ở mọi gian. Chọn gian bất kỳ để luyện lại.</p>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {grouped.map((zone) => (
            <section key={zone.id}>
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">{zone.nameEn}</p>
                  <h2 className="text-xl font-black text-ink">{zone.nameVi}</h2>
                </div>
                <span className="text-xs text-ink-light">{zone.stations.length} tình huống</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {zone.stations.map((st, i) => {
                  const m = stamps[st.slug] || [false, false];
                  const label = m[0] && m[1] ? "Luyện lại" : m[0] || m[1] ? `Luyện tiếp vai ${m[0] ? "B" : "A"}` : "Bắt đầu luyện";
                  const href = m[0] !== m[1] ? `/student/roleplay/${st.slug}?role=${m[0] ? 1 : 0}` : `/student/roleplay/${st.slug}`;
                  return (
                    <Link key={st.slug} href={href}
                      className="group rounded-md border-2 border-line bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft">
                      <div className="flex items-start justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-sm bg-primary-light font-black text-primary-dark">{String(i + 1).padStart(2, "0")}</span>
                        <span className="flex gap-1">
                          {m.map((done, j) => (
                            <span key={j} title={`Vai ${roleLetter(j)}${done ? " – đã xong" : ""}`}
                              className={`grid h-7 w-7 place-items-center rounded-pill text-xs font-bold ${done ? "bg-success-soft text-success" : "bg-line-subtle text-ink-light"}`}>
                              {done ? <Check className="h-3.5 w-3.5" /> : roleLetter(j)}
                            </span>
                          ))}
                        </span>
                      </div>
                      <h3 className="mt-4 font-black text-ink group-hover:text-primary">{st.nameVi}</h3>
                      <p className="mt-0.5 text-xs text-ink-light">{st.nameEn}</p>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-muted">{st.situation}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">{label} <ArrowRight className="h-3.5 w-3.5" /></span>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="space-y-4">
          <Panel>
            <h3 className="font-black text-ink">Lịch sử luyện tập</h3>
            <div className="mt-4 space-y-3">
              {(me?.history ?? []).slice(0, 8).map((s) => (
                <div key={s.id} className="border-b border-line-subtle pb-3 last:border-0">
                  <p className="text-sm font-bold text-ink">{s.stationNameVi}</p>
                  <p className="mt-1 text-xs leading-5 text-ink-muted">
                    Vai {roleLetter(s.role)} · {formatDuration(s.durationSeconds)} · xem mẫu {s.peekCount} lần
                    {s.points !== null ? ` · điểm ${s.points}% (${s.correctAnswers} câu đúng)` : ""}
                    {s.avgScore !== null ? ` · khớp TB ${s.avgScore}%` : ""}
                  </p>
                </div>
              ))}
              {me && !me.history.length && <p className="text-sm text-ink-light">Chưa có lượt luyện tập.</p>}
            </div>
          </Panel>
          <button onClick={load} disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-sm border-2 border-line bg-white py-3 text-sm font-bold text-ink-muted hover:border-primary hover:text-primary disabled:opacity-50">
            <RefreshCw className="h-4 w-4" />Làm mới tiến độ
          </button>
        </aside>
      </div>
    </main>
  );
}
