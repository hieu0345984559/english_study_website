"use client";
import Link from "next/link";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";
import { findStation, type RolePlayStation, type RolePosition } from "@/lib/roleplay/stations";
import { vocabImage } from "@/lib/roleplay/vocabImages";
import {
  DialoguePractice, PhraseLine, POINTS_PER_CORRECT, SpeakButton, StructurePractice, pointsFor,
  type AnswerSummary, type DialogueMode,
} from "@/components/roleplay/speech";
import { Notice, Panel, PrimaryButton, SecondaryButton, roleLetter } from "@/components/roleplay/ui";

// Chuyển từ ISC frontend/components/isc/student-portal.tsx (StationPractice).
const STEPS = ["Tình huống & chọn vai", "Từ vựng & mẫu câu", "Nghe hội thoại", "Luyện nói mở rộng", "Nhập vai"] as const;
const LAST_STEP = STEPS.length - 1;

export default function RolePlayStationPage({ params }: { params: { slug: string } }) {
  const station = findStation(params.slug);
  if (!station) {
    return (
      <main className="mx-auto max-w-xl space-y-4 p-8">
        <Notice>Không có gian nhập vai “{params.slug}”.</Notice>
        <Link href="/student/roleplay" className="font-bold text-primary underline">Về danh sách gian</Link>
      </main>
    );
  }
  return (
    <Suspense fallback={<p role="status" className="p-8 text-center text-ink-muted">Đang mở gian luyện…</p>}>
      <StationPractice station={station} />
    </Suspense>
  );
}

function StationPractice({ station }: { station: RolePlayStation }) {
  const search = useSearchParams();
  const router = useRouter();
  const [stamps, setStamps] = useState<[boolean, boolean]>([false, false]);
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0); // bước xa nhất đã mở, để quay lại được
  const [role, setRole] = useState<RolePosition | null>(null);
  const [peek, setPeek] = useState(0);
  const [started, setStarted] = useState<number | null>(null);
  const [completed, setCompleted] = useState<{ mode: DialogueMode; summary: AnswerSummary } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [level, setLevel] = useState<1 | 2>(1); // bước "Luyện nói mở rộng": 1 = theo cấu trúc, 2 = nói tự do
  const [done, setDone] = useState<{ role: RolePosition; newStamp: boolean; stamps: [boolean, boolean]; summary: AnswerSummary } | null>(null);

  const go = (n: number) => { setStep(n); setMaxStep((m) => Math.max(m, n)); };

  const chooseRole = useCallback((r: RolePosition) => {
    setRole(r); setPeek(0); setCompleted(null); setDone(null); setError(""); setStarted(Date.now());
    setStep(1); setMaxStep(1);
  }, []);

  const openRoleplayChat = () => {
    if (role === null) return;
    window.dispatchEvent(new CustomEvent("leaf:roleplay-start", { detail: {
      stationSlug: station.slug, stationName: station.nameVi, role, roleName: roleName(role),
    } }));
  };

  useEffect(() => {
    const onComplete = (event: Event) => {
      const summary = (event as CustomEvent<AnswerSummary>).detail;
      if (!summary || role === null) return;
      setCompleted({ mode: "roleplay", summary });
      setStep(LAST_STEP);
      setMaxStep(LAST_STEP);
      setError("");
    };
    window.addEventListener("leaf:roleplay-complete", onComplete);
    return () => window.removeEventListener("leaf:roleplay-complete", onComplete);
  }, [role]);

  useEffect(() => {
    fetch("/api/roleplay/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.stamps?.[station.slug]) setStamps(d.stamps[station.slug]); })
      .catch(() => {});
  }, [station.slug]);

  // Đến từ gợi ý "Luyện vai B ngay": mở thẳng bước 2 với vai đó
  useEffect(() => {
    const r = search.get("role");
    if (r === "0" || r === "1") chooseRole(Number(r) as RolePosition);
  }, [search, chooseRole]);

  async function finish() {
    if (role === null || !completed) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/roleplay/practices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stationSlug: station.slug, role, mode: completed.mode, peekCount: peek,
          durationSeconds: started ? Math.max(0, Math.floor((Date.now() - started) / 1000)) : null,
          ...completed.summary,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Không lưu được lượt luyện");
      setStamps(data.stationStamps);
      setDone({ role, newStamp: data.newStamp, stamps: data.stationStamps, summary: completed.summary });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const roleName = (r: number) => station.roles.find((x) => x.position === r)?.nameVi ?? `Vai ${roleLetter(r)}`;

  // Màn hình sau khi hoàn thành: gợi ý luân phiên sang vai còn lại
  if (done) {
    const other = (done.role === 0 ? 1 : 0) as RolePosition;
    const otherDone = done.stamps[other];
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-10">
        <Panel className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-pill bg-success-soft text-success"><Check className="h-7 w-7" /></div>
          <h1 className="mt-4 text-2xl font-black text-ink">{done.newStamp ? `Nhận dấu vai ${roleLetter(done.role)}!` : `Đã lưu thêm một lượt vai ${roleLetter(done.role)}`}</h1>
          <p className="mt-2 text-sm text-ink-muted">{station.nameVi} · {roleName(done.role)} · xem câu mẫu {peek} lần</p>
          <p className="mt-1 text-sm font-bold text-ink">{answerText(done.summary)}</p>
          {!otherDone ? (
            <>
              <p className="mx-auto mt-5 max-w-md rounded-sm bg-primary-light px-4 py-3 text-sm leading-6 text-primary-dark">
                Mỗi tình huống cần luyện <b>cả hai vai</b>: người cung cấp dịch vụ và người sử dụng dịch vụ. Giờ thử đổi sang <b>vai {roleLetter(other)} – {roleName(other)}</b> nhé!
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <PrimaryButton onClick={() => chooseRole(other)}>Luyện vai {roleLetter(other)} ngay<ArrowRight className="h-4 w-4" /></PrimaryButton>
                <SecondaryButton onClick={() => router.push("/student/roleplay")}>Để sau, về danh sách</SecondaryButton>
              </div>
            </>
          ) : (
            <>
              <p className="mt-5 text-sm font-bold text-success">Bạn đã có đủ dấu A và B ở tình huống này. 🎉</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <PrimaryButton onClick={() => router.push("/student/roleplay")}>Chọn tình huống khác<ArrowRight className="h-4 w-4" /></PrimaryButton>
                <SecondaryButton onClick={() => chooseRole(done.role)}>Luyện lại vai {roleLetter(done.role)}</SecondaryButton>
              </div>
            </>
          )}
        </Panel>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
      <Panel>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Link href="/student/roleplay" className="mb-4 inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 text-sm font-bold text-white transition hover:opacity-90">
              <ArrowLeft className="h-4 w-4" />Quay lại danh sách
            </Link>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">{station.nameEn}</p>
            <h1 className="text-2xl font-black text-ink">{station.nameVi}</h1>
          </div>
          {role !== null && <span className="rounded-sm bg-ink px-4 py-2 text-sm font-bold text-white">Vai {roleLetter(role)} · {roleName(role)}</span>}
        </div>

        {/* Thanh các bước */}
        <ol className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {STEPS.map((label, i) => {
            const reachable = i <= maxStep;
            const ticked = i < maxStep || (i === LAST_STEP && completed);
            return (
              <li key={label}>
                <button disabled={!reachable} onClick={() => go(i)} aria-current={i === step ? "step" : undefined}
                  className={`flex w-full items-center gap-2 rounded-sm border px-3 py-2 text-left text-xs font-bold transition ${i === step ? "border-primary/40 bg-primary-light text-primary-dark" : reachable ? "border-line text-ink-muted hover:bg-canvas" : "border-line-subtle text-ink-light/60"}`}>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-pill ${ticked ? "bg-success-soft text-success" : i === step ? "bg-primary text-white" : "bg-line-subtle"}`}>
                    {ticked ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  {label}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-6">
          {step === 0 && (
            <div>
              <div className="rounded-md bg-canvas p-5">
                <h2 className="font-black text-ink">Tình huống</h2>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{station.situation}</p>
                {station.value && <p className="mt-3 text-sm text-ink-muted"><b className="text-primary-dark">Giá trị: </b>{station.value}</p>}
              </div>
              <h2 className="mt-6 font-black text-ink">Bạn muốn nhận vai nào?</h2>
              <p className="mt-1 text-xs text-ink-muted">Mỗi tình huống cần luyện cả hai vai để nhận đủ dấu A và B.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {station.roles.map((r) => (
                  <button key={r.position} onClick={() => chooseRole(r.position)}
                    className="rounded-md border-2 border-line bg-white p-4 text-left transition hover:border-primary/40 hover:shadow-soft">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-primary">Vai {roleLetter(r.position)} · {r.position === 0 ? "cung cấp dịch vụ" : "sử dụng dịch vụ"}</span>
                      {stamps[r.position] && <span className="inline-flex items-center gap-1 rounded-pill bg-success-soft px-2 py-0.5 text-[11px] font-bold text-success"><Check className="h-3 w-3" />Đã có dấu</span>}
                    </div>
                    <p className="mt-2 text-lg font-black text-ink">{r.nameVi}</p>
                    <p className="text-xs text-ink-light">{r.nameEn}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && role !== null && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-md bg-canvas p-4">
                <h2 className="font-black text-ink">Từ vựng</h2>
                <p className="mt-1 text-xs text-ink-muted">Nhìn hình, bấm 🔊 để nghe và đọc to theo.</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {station.vocab.map((v, i) => <VocabCard key={i} term={v.term} meaningVi={v.meaningVi} image={v.image} id={`vo-${i}`} />)}
                </div>
                {!station.vocab.length && <p className="text-sm text-ink-muted">Gian này chưa có từ vựng.</p>}
              </div>
              <div className="rounded-md bg-canvas p-4">
                <h2 className="font-black text-ink">Mẫu câu cho vai {roleLetter(role)}</h2>
                <p className="mt-1 text-xs text-ink-muted">Bấm 🔊 để nghe, bấm vào ô xanh có viền đứt để đổi từ thay thế. Đọc to vài lần trước khi sang bước sau.</p>
                <div className="mt-3 space-y-2">
                  {station.phrases.filter((p) => p.role === role).map((p, i) => <PhraseLine key={`${station.slug}-${role}-${i}`} id={`ph-${role}-${i}`} text={p.text} />)}
                  {!station.phrases.some((p) => p.role === role) && <p className="text-sm text-ink-muted">Chưa có mẫu câu cho vai này.</p>}
                </div>
              </div>
            </div>
          )}

          {step === 2 && role !== null && (
            <div>
              <p className="mb-3 text-sm text-ink-muted">Nghe toàn bộ hội thoại một lượt để nắm mạch tình huống. Bấm vào từng câu để nghe lại.</p>
              <DialoguePractice dialogue={station.dialogue} role={role} modes={["listen"]} />
            </div>
          )}

          {step === 3 && role !== null && (
            <div>
              <div role="tablist" className="mb-4 grid gap-2 sm:grid-cols-2">
                {([[1, "Mức 1 · Nói theo cấu trúc", "Giữ khung câu, tự đổi thông tin"], [2, "Mức 2 · Nói tự do (nâng cao)", "AI hỏi, em trả lời theo ý mình"]] as const).map(([lv, title, sub]) => (
                  <button key={lv} role="tab" aria-selected={level === lv} onClick={() => setLevel(lv)}
                    className={`rounded-sm border px-4 py-3 text-left transition ${level === lv ? "border-primary/40 bg-primary-light" : "border-line hover:bg-canvas"}`}>
                    <p className={`text-sm font-bold ${level === lv ? "text-primary-dark" : "text-ink"}`}>{title}</p>
                    <p className="text-xs text-ink-muted">{sub}</p>
                  </button>
                ))}
              </div>
              {level === 1 ? (
                <>
                  <p className="mb-3 text-sm leading-6 text-ink-muted">
                    Nói câu <b>của riêng em</b> theo khung: giữ nguyên các từ cố định, tự đổi thông tin ở ô trống (dùng gợi ý hoặc từ khác em biết).
                    Ví dụ khung <i>I have a (1).</i> → em nói <i>“I have a toothache.”</i> Phần này để luyện, không tính vào điểm nhập vai.
                  </p>
                  <StructurePractice phrases={station.phrases.filter((p) => p.role === role).map((p) => p.text)} idPrefix={`st-${station.slug}-${role}`} />
                </>
              ) : (
                <>
                  <p className="mb-3 text-sm leading-6 text-ink-muted">
                    AI sẽ đóng vai {roleName(role === 0 ? 1 : 0)} trong tình huống <b>{station.nameVi}</b>. Mở bong bóng Leaf để bắt đầu; câu trả lời của AI sẽ dựa vào lời em nói và bối cảnh này.
                  </p>
                  <PrimaryButton onClick={openRoleplayChat}>
                    Mở bong bóng Leaf AI <ArrowRight className="h-4 w-4" />
                  </PrimaryButton>
                </>
              )}
            </div>
          )}

          {step === LAST_STEP && role !== null && (
            <div>
              <div className="rounded-md border border-primary/15 bg-primary-light p-5">
                <h2 className="font-black text-primary-dark">Trò chuyện theo tình huống</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
                  Hội thoại mẫu ở bước trước chỉ để nghe tham khảo. Ở đây, Leaf nhập vai <b>{roleName(role === 0 ? 1 : 0)}</b>, nghe câu trả lời của em và nối tiếp cuộc trò chuyện ngay trong bong bóng chat.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <PrimaryButton onClick={openRoleplayChat}>Mở Leaf AI và bắt đầu<ArrowRight className="h-4 w-4" /></PrimaryButton>
                  {completed && <span role="status" className="text-sm font-semibold text-success">Đã hoàn tất hội thoại với Leaf AI.</span>}
                </div>
              </div>
            </div>
          )}
        </div>

        {error && <div className="mt-5"><Notice>{error}</Notice></div>}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle pt-5">
          <p className="flex items-center gap-2 text-sm text-ink-muted"><Clock3 className="h-4 w-4" />{role === null ? "Chọn vai để bắt đầu tính thời gian" : `Đang luyện · xem câu mẫu ${peek} lần`}</p>
          <div className="flex flex-wrap gap-2">
            {step > 0 && <SecondaryButton onClick={() => go(step - 1)}><ArrowLeft className="h-4 w-4" />Bước trước</SecondaryButton>}
            {step > 0 && step < LAST_STEP && <PrimaryButton onClick={() => go(step + 1)}>Bước tiếp: {STEPS[step + 1]}<ArrowRight className="h-4 w-4" /></PrimaryButton>}
            {step === LAST_STEP && (
              <PrimaryButton onClick={finish} disabled={saving || !completed} title={completed ? "" : "Đi hết hội thoại ở chế độ nhập vai để hoàn thành"}>
                {saving ? "Đang lưu..." : completed ? "Hoàn thành vai này" : "Đi hết hội thoại để hoàn thành"}<Check className="h-4 w-4" />
              </PrimaryButton>
            )}
          </div>
        </div>
      </Panel>
    </main>
  );
}

/** Câu tóm tắt phần tự nói/viết của một lượt. */
function answerText(a: AnswerSummary) {
  if (a.ownLines === null || a.answered === null) return "Đã hoàn tất hội thoại tự do với Leaf AI · không chấm điểm theo câu mẫu.";
  if (!a.ownLines) return "";
  if (!a.answered) return "Điểm lượt này: 0% · chưa nói/viết câu nào (lần sau hãy thử 🎤 Nói hoặc ✍️ Viết).";
  const how = [a.micAnswers ? `🎤 ${a.micAnswers}` : "", a.textAnswers ? `✍️ ${a.textAnswers}` : ""].filter(Boolean).join(" · ");
  return `Điểm lượt này: ${pointsFor(a.correctAnswers)}% (${a.correctAnswers} câu đúng hoàn toàn × ${POINTS_PER_CORRECT}%) · đã nói/viết ${a.answered}/${a.ownLines} câu (${how})`;
}

/** Thẻ từ vựng có hình minh họa (ảnh hoặc emoji mặc định), bấm loa để nghe. */
function VocabCard({ term, meaningVi, image, id }: { term: string; meaningVi: string; image?: string | null; id: string }) {
  const pic = vocabImage(term, image);
  return (
    <div className="flex flex-col items-center gap-1 rounded-sm bg-white p-3 text-center shadow-sm">
      <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-sm bg-primary-light">
        {pic?.kind === "url"
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={pic.value} alt={term} loading="lazy" className="h-full w-full object-cover" />
          : <span className="text-4xl leading-none" aria-hidden>{pic?.value ?? term.charAt(0).toUpperCase()}</span>}
      </div>
      <p className="mt-1 text-sm font-bold leading-tight text-ink">{term}</p>
      <p className="text-xs leading-tight text-ink-muted">{meaningVi}</p>
      <SpeakButton text={term} id={id} label={`Nghe: ${term}`} className="mt-1 !h-7 !w-7 bg-canvas" />
    </div>
  );
}
