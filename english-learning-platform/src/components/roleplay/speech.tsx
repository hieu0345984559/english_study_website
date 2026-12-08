"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

/**
 * Chuyển từ ISC (frontend/components/isc/speech.tsx), đổi màu cam sang màu primary của Adaptive English.
 * Giọng đọc AI dùng Web Speech API có sẵn trong trình duyệt (không cần API key).
 * Chrome/Edge có giọng "Google"/"Microsoft … Online (Natural)" nghe tự nhiên nhất.
 */
type SpeakOptions = { id?: string; lang?: string; onEnd?: () => void };
type SpeechApi = {
  supported: boolean;
  speakingId: string | null;
  slow: boolean;
  setSlow: (v: boolean) => void;
  speak: (text: string, opts?: SpeakOptions) => void;
  stop: () => void;
};

const SpeechContext = createContext<SpeechApi | null>(null);

function pickVoice(voices: SpeechSynthesisVoice[], lang: string) {
  const prefix = lang.slice(0, 2);
  const same = voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(prefix));
  const exact = same.filter((v) => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());
  const pool = exact.length ? exact : same;
  return pool.find((v) => /natural|online/i.test(v.name)) || pool.find((v) => /google/i.test(v.name)) || pool[0] || null;
}

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const [supported, setSupported] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [slow, setSlowState] = useState(false);
  // Dùng ref để các lời đọc đang xếp hàng (callback cũ) cũng nhận tốc độ mới ngay
  const slowRef = useRef(false);
  const setSlow = useCallback((v: boolean) => { slowRef.current = v; setSlowState(v); }, []);
  const voices = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);
    const load = () => { voices.current = window.speechSynthesis.getVoices(); };
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", load);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, []);

  const speak = useCallback((text: string, opts: SpeakOptions = {}) => {
    if (!("speechSynthesis" in window) || !text.trim()) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const lang = opts.lang || "en-US";
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    const voice = pickVoice(voices.current, lang);
    if (voice) u.voice = voice;
    u.rate = slowRef.current ? 0.7 : 0.95;
    const id = opts.id ?? text;
    u.onstart = () => setSpeakingId(id);
    const done = (finished: boolean) => {
      setSpeakingId((cur) => (cur === id ? null : cur));
      if (finished) opts.onEnd?.();
    };
    u.onend = () => done(true);
    u.onerror = () => done(false);
    synth.speak(u);
  }, []);

  return <SpeechContext.Provider value={{ supported, speakingId, slow, setSlow, speak, stop }}>{children}</SpeechContext.Provider>;
}

export function useSpeech() {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error("useSpeech phải nằm trong <SpeechProvider>");
  return ctx;
}

/** Nút loa nhỏ: bấm để đọc, bấm lần nữa để dừng. */
export function SpeakButton({ text, id, lang, className = "", label = "Nghe" }: { text: string; id?: string; lang?: string; className?: string; label?: string }) {
  const { supported, speakingId, speak, stop } = useSpeech();
  if (!supported) return null;
  const key = id ?? text;
  const active = speakingId === key;
  return (
    <button type="button" aria-label={active ? "Dừng đọc" : label} title={active ? "Dừng" : label}
      onClick={(e) => { e.stopPropagation(); active ? stop() : speak(text, { id: key, lang }); }}
      className={`inline-grid size-8 shrink-0 place-items-center rounded-full transition ${active ? "animate-pulse bg-primary text-white" : "bg-white/80 text-slate-500 hover:bg-primary-light hover:text-primary-dark"} ${className}`}>
      <Volume2 size={15} />
    </button>
  );
}

// ---------- Mẫu câu có ô thay thế {a|b|c} ----------
type Part = { text: string } | { options: string[] };
export function parsePhrase(text: string): Part[] {
  const parts: Part[] = [];
  const re = /\{([^}]+)\}/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ options: m[1].split("|").map((s) => s.trim()) });
    last = re.lastIndex;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** Mẫu câu: các ô thay thế là nút bấm để đổi lựa chọn; loa đọc đúng câu đang chọn. */
export function PhraseLine({ text, id }: { text: string; id: string }) {
  const parts = parsePhrase(text);
  const [choice, setChoice] = useState<number[]>(() => parts.map(() => 0));
  const sentence = parts.map((p, i) => ("text" in p ? p.text : p.options[choice[i]])).join("");
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white p-3 text-sm">
      <SpeakButton text={sentence} id={id} className="bg-slate-50" />
      <p className="leading-7">
        {parts.map((p, i) => "text" in p ? <span key={i}>{p.text}</span> : (
          <button key={i} type="button" title={`Bấm để đổi: ${p.options.join(" / ")}`}
            onClick={() => setChoice((c) => c.map((v, j) => (j === i ? (v + 1) % p.options.length : v)))}
            className="mx-0.5 rounded-md border border-dashed border-primary/40 bg-primary-light px-1.5 font-semibold text-primary-dark hover:bg-primary-light">
            {p.options[choice[i]]}{p.options.length > 1 && <span className="ml-1 text-[10px] text-primary/60">⇄</span>}
          </button>
        ))}
      </p>
    </div>
  );
}

// ---------- Hội thoại: nghe cả bài / nhập vai cùng AI / luyện cặp với bạn ----------
type Line = { lineNo: number; role: 0 | 1; textEn: string; textVi: string };
export type DialogueMode = "listen" | "roleplay" | "pair";
type Mode = "idle" | DialogueMode;

/** Cách tính điểm: mỗi câu khớp 100% với câu mẫu được 25%, tối đa 100%. Câu đúng một phần không được điểm. */
export const POINTS_PER_CORRECT = 25;
export const MAX_POINTS = 100;
export const pointsFor = (correct: number) => Math.min(MAX_POINTS, correct * POINTS_PER_CORRECT);

/** Tổng hợp phần học sinh tự nói/viết trong một lượt nhập vai (gửi lên backend khi hoàn thành). */
export type AnswerSummary = { ownLines: number | null; answered: number | null; avgScore: number | null; micAnswers: number; textAnswers: number; correctAnswers: number };

function summarize(dialogue: Line[], role: 0 | 1, attempts: Record<number, Attempt>): AnswerSummary {
  const mine = dialogue.map((l, i) => [l, i] as const).filter(([l]) => l.role === role);
  const done = mine.map(([, i]) => attempts[i]).filter(Boolean) as Attempt[];
  return {
    ownLines: mine.length,
    answered: done.length,
    avgScore: done.length ? Math.round(done.reduce((s, a) => s + a.score, 0) / done.length) : null,
    micAnswers: done.filter((a) => a.via === "mic").length,
    textAnswers: done.filter((a) => a.via === "text").length,
    correctAnswers: done.filter((a) => a.score === 100).length,
  };
}

const MODE_LABEL: Record<DialogueMode, string> = {
  listen: "▶ Nghe cả bài",
  roleplay: "🤖 Nhập vai cùng AI",
  pair: "👥 Luyện cặp với bạn",
};

/**
 * modes: các chế độ được phép ở bước hiện tại.
 * onComplete: gọi khi học sinh đi hết hội thoại ở chế độ nhập vai/luyện cặp (điều kiện để nhận dấu).
 * Nếu trình duyệt không có giọng đọc, "Nhập vai cùng AI" tự chuyển thành bấm "Tiếp" qua từng câu.
 */
export function DialoguePractice({ dialogue, role, onPeek, modes = ["listen", "roleplay", "pair"], onComplete }: {
  dialogue: Line[]; role: 0 | 1; onPeek?: () => void; modes?: DialogueMode[]; onComplete?: (mode: DialogueMode, summary: AnswerSummary) => void;
}) {
  const { supported, speak, stop, speakingId, slow, setSlow } = useSpeech();
  const [mode, setMode] = useState<Mode>("idle");
  const [lastMode, setLastMode] = useState<DialogueMode | null>(null);
  const [cursor, setCursor] = useState(-1);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const attemptsRef = useRef(attempts);
  attemptsRef.current = attempts;
  const run = useRef(0); // mỗi lần bắt đầu/dừng tăng lên để bỏ qua callback cũ
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  const halt = useCallback(() => { run.current++; stop(); setMode("idle"); setCursor(-1); }, [stop]);
  useEffect(() => halt, [halt]);                       // dừng khi rời trang
  useEffect(() => { halt(); setRevealed(new Set()); setAttempts({}); setLastMode(null); }, [role, dialogue, halt]); // đổi vai/gian thì làm lại

  /** Câu này có phải chờ học sinh bấm "Tiếp" không (thay vì AI đọc)? */
  const waitsForUser = useCallback((line: Line, m: Mode) =>
    m === "pair" || (m === "roleplay" && (line.role === role || !supported)) || (m === "listen" && !supported),
  [role, supported]);

  const step = useCallback((i: number, m: Mode, token: number) => {
    if (token !== run.current) return;
    if (i >= dialogue.length) {
      setMode("idle"); setCursor(dialogue.length);
      if (m === "roleplay" || m === "pair") completeRef.current?.(m, summarize(dialogue, role, attemptsRef.current));
      return;
    }
    setCursor(i);
    lineRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const line = dialogue[i];
    if (waitsForUser(line, m)) return; // chờ bấm "Tiếp"
    speak(line.textEn, { id: `dlg-${i}`, onEnd: () => setTimeout(() => step(i + 1, m, token), 450) });
  }, [dialogue, role, speak, waitsForUser]);

  const start = (m: DialogueMode) => { const token = ++run.current; setMode(m); setLastMode(m); setRevealed(new Set()); setAttempts({}); step(0, m, token); };
  const next = () => step(cursor + 1, mode, run.current);
  const reveal = (i: number) => { if (!revealed.has(i)) { setRevealed((s) => new Set(s).add(i)); onPeek?.(); } };

  const practising = mode === "roleplay" || mode === "pair";
  const waiting = mode !== "idle" && cursor >= 0 && cursor < dialogue.length && waitsForUser(dialogue[cursor], mode);
  const finished = cursor === dialogue.length;
  const partner = role === 0 ? "B" : "A";
  const me = role === 0 ? "A" : "B";

  return (
    <div className="rounded-2xl border border-slate-200 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold">Hội thoại mẫu</h3>
        <div className="flex flex-wrap items-center gap-2">
          {supported && (
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} className="accent-primary" />Đọc chậm
            </label>
          )}
          {mode === "idle" ? modes.map((m) => (
            <button key={m} onClick={() => start(m)}
              className={m === "listen" ? "rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50" : "rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700"}>
              {MODE_LABEL[m]}{m === "roleplay" && !supported ? " (tự đọc)" : ""}
            </button>
          )) : (
            <button onClick={halt} className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50">■ Dừng</button>
          )}
        </div>
      </div>
      {!supported && <p className="mt-2 text-xs text-amber-600">Trình duyệt này chưa hỗ trợ giọng đọc (nên dùng Chrome, Edge hoặc Safari bản mới). Bạn vẫn luyện được: tự đọc từng câu rồi bấm <b>Tiếp</b>.</p>}
      {(practising || lastMode === "roleplay" || lastMode === "pair") && (() => {
        const correct = summarize(dialogue, role, attempts).correctAnswers;
        return (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-xs text-white">
            <span className="font-bold">Điểm: {pointsFor(correct)}%</span>
            <span className="text-slate-300">{correct} câu đúng hoàn toàn · mỗi câu đúng +{POINTS_PER_CORRECT}%, tối đa {MAX_POINTS}%</span>
          </div>
        );
      })()}
      {mode === "roleplay" && (
        <p className="mt-3 rounded-xl bg-primary-light px-3 py-2 text-xs leading-5 text-primary-dark">
          {supported ? `AI đọc lời của vai ${partner}. ` : ""}Đến lượt bạn (vai {me}), hãy nói to câu của mình rồi bấm <b>Tiếp</b>. Cố gắng nói mà không cần xem câu mẫu.
        </p>
      )}
      {mode === "pair" && (
        <p className="mt-3 rounded-xl bg-primary-light px-3 py-2 text-xs leading-5 text-primary-dark">
          Hai bạn ngồi cùng máy: bạn giữ vai {me}, bạn kia giữ vai {partner}. Mỗi người nói to câu của mình rồi bấm <b>Tiếp</b>. Câu của vai {me} được che để bạn tự nói.
        </p>
      )}

      <div className="mt-4 space-y-3">
        {dialogue.map((line, i) => {
          const mine = line.role === role;
          const current = i === cursor;
          const hidden = practising && mine && !revealed.has(i) && i >= cursor;
          return (
            <div key={line.lineNo} ref={(el) => { lineRefs.current[i] = el; }} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div onClick={() => mode === "idle" && supported && speak(line.textEn, { id: `dlg-${i}` })}
                className={`max-w-[90%] rounded-2xl p-3 transition ${mine ? "bg-primary text-white" : "bg-slate-100 text-slate-800"} ${current ? "ring-4 ring-primary/30" : ""} ${mode === "idle" && supported ? "cursor-pointer hover:opacity-90" : ""} ${mode !== "idle" && !current && i > cursor ? "opacity-50" : ""}`}>
                <div className="mb-1 flex items-center justify-between gap-3">
                  <p className="text-[10px] font-bold uppercase opacity-70">Vai {line.role === 0 ? "A" : "B"}{mine ? " · bạn" : mode === "roleplay" && supported ? " · AI" : mode === "pair" ? " · bạn cùng cặp" : ""}</p>
                  <span className="flex items-center gap-1.5">
                    {attempts[i] && !(waiting && current) && <span className="rounded bg-white/25 px-1.5 text-[10px] font-bold">{attempts[i].via === "mic" ? "🎤" : "✍️"} {attempts[i].score === 100 ? `✓ +${POINTS_PER_CORRECT}%` : `${attempts[i].score}% khớp`}</span>}
                    {speakingId === `dlg-${i}` && <Volume2 size={13} className="animate-pulse" />}
                  </span>
                </div>
                {hidden ? (
                  <div className="space-y-2">
                    <p className="select-none text-sm font-semibold blur-sm" aria-hidden>{line.textEn}</p>
                    {current && <button onClick={(e) => { e.stopPropagation(); reveal(i); }} className="rounded-md bg-white/20 px-2 py-1 text-[11px] font-bold hover:bg-white/30">👀 Xem câu mẫu</button>}
                  </div>
                ) : (
                  <>
                    <p className="text-sm font-semibold">{line.textEn}</p>
                    <p className="mt-1 text-xs opacity-75">{line.textVi}</p>
                  </>
                )}
                {waiting && current && mine && practising && (
                  <AnswerBox expected={line.textEn} attempt={attempts[i]} onBeforeListen={stop}
                    onAttempt={(a) => setAttempts((x) => ({ ...x, [i]: a }))} />
                )}
                {waiting && current && (
                  <div className="mt-2 flex gap-2">
                    {supported && (!mine || revealed.has(i) || mode === "listen") && <button onClick={(e) => { e.stopPropagation(); speak(line.textEn, { id: `dlg-${i}` }); }} className={`rounded-md px-2 py-1 text-[11px] font-bold ${mine ? "bg-white/20 hover:bg-white/30" : "bg-white text-slate-700 hover:bg-slate-50"}`}>🔊 Nghe mẫu</button>}
                    <button onClick={(e) => { e.stopPropagation(); next(); }} className={`rounded-md px-3 py-1 text-[11px] font-bold ${mine ? "bg-white text-primary-dark hover:bg-primary-light" : "bg-slate-900 text-white hover:bg-slate-700"}`}>Tiếp ▶</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {finished && (
        <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          {lastMode === "roleplay" || lastMode === "pair"
            ? "Hoàn tất nhập vai! Bấm “Hoàn thành vai này” để nhận dấu."
            : "Đã nghe hết hội thoại. Sang bước tiếp theo để tự nhập vai."}
        </p>
      )}
    </div>
  );
}

// ---------- Học sinh trả lời: nói qua micro hoặc viết ----------
/* eslint-disable @typescript-eslint/no-explicit-any */
type Recognizer = { start(): void; stop(): void; abort(): void; lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  onresult: ((e: any) => void) | null; onerror: ((e: any) => void) | null; onend: (() => void) | null };

function getRecognizerCtor(): (new () => Recognizer) | null {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

const words = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean);

/** So khớp từng từ theo thứ tự (LCS): trả về % từ của câu mẫu xuất hiện đúng thứ tự trong câu trả lời. */
export function scoreAnswer(expected: string, answer: string) {
  const exp = words(expected), ans = words(answer);
  const dp = Array.from({ length: exp.length + 1 }, () => new Array(ans.length + 1).fill(0));
  for (let i = exp.length - 1; i >= 0; i--)
    for (let j = ans.length - 1; j >= 0; j--)
      dp[i][j] = exp[i] === ans[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array(exp.length).fill(false);
  for (let i = 0, j = 0; i < exp.length && j < ans.length;) {
    if (exp[i] === ans[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const score = exp.length ? Math.round((hit.filter(Boolean).length / exp.length) * 100) : 0;
  return { score, tokens: exp.map((w, i) => ({ w, ok: hit[i] })) };
}

export type Attempt = { text: string; via: "mic" | "text"; score: number };

const MIC_ERRORS: Record<string, string> = {
  "not-allowed": "Chưa được phép dùng micro. Hãy cho phép micro trên trình duyệt, hoặc bấm ✍️ Viết.",
  "service-not-allowed": "Chưa được phép dùng micro. Hãy cho phép micro trên trình duyệt, hoặc bấm ✍️ Viết.",
  "no-speech": "Không nghe thấy gì. Nói to và rõ hơn rồi thử lại.",
  "audio-capture": "Không tìm thấy micro. Hãy bấm ✍️ Viết.",
  "network": "Nhận dạng giọng nói cần kết nối mạng. Hãy thử lại hoặc bấm ✍️ Viết.",
};

/** Micro nhận dạng tiếng Anh: gọi onFinal(câu nhận được) khi học sinh nói xong. Dùng chung cho nhập vai và nói theo cấu trúc. */
function useRecognizer(onFinal: (text: string) => void, onBeforeListen?: () => void) {
  const [micOk] = useState(() => !!getRecognizerCtor());
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState("");
  const rec = useRef<Recognizer | null>(null);
  const finalText = useRef("");
  const cb = useRef(onFinal);
  cb.current = onFinal;

  useEffect(() => () => rec.current?.abort(), []);

  function listen() {
    if (listening) { rec.current?.stop(); return; }
    const Ctor = getRecognizerCtor();
    if (!Ctor) return;
    onBeforeListen?.();
    setError(""); setInterim(""); finalText.current = "";
    const r = new Ctor();
    r.lang = "en-US"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    r.onresult = (e: any) => {
      let fin = "", tmp = "";
      for (let k = 0; k < e.results.length; k++) {
        const t = e.results[k][0].transcript;
        if (e.results[k].isFinal) fin += t; else tmp += t;
      }
      finalText.current = fin || finalText.current;
      setInterim(fin || tmp);
    };
    r.onerror = (e: any) => setError(MIC_ERRORS[e?.error] ?? "Không nhận dạng được. Hãy thử lại hoặc bấm ✍️ Viết.");
    r.onend = () => {
      setListening(false);
      if (finalText.current) cb.current(finalText.current);
    };
    rec.current = r;
    try { r.start(); setListening(true); } catch { setError("Không bật được micro. Hãy bấm ✍️ Viết."); }
  }
  return { micOk, listening, interim, error, setError, listen };
}

/** Ô trả lời ở lượt của học sinh: 🎤 Nói / ✍️ Viết, rồi chấm mức khớp với câu mẫu. */
export function AnswerBox({ expected, attempt, onAttempt, onBeforeListen }: {
  expected: string; attempt?: Attempt; onAttempt: (a: Attempt) => void; onBeforeListen?: () => void;
}) {
  const [writing, setWriting] = useState(false);
  const [typed, setTyped] = useState("");

  const submit = (text: string, via: Attempt["via"]) => {
    if (!text.trim()) return;
    onAttempt({ text: text.trim(), via, score: scoreAnswer(expected, text).score });
  };
  const mic = useRecognizer((t) => submit(t, "mic"), () => { onBeforeListen?.(); setWriting(false); });

  const result = attempt ? scoreAnswer(expected, attempt.text) : null;
  const verdict = !attempt ? ""
    : attempt.score === 100 ? `Đúng hoàn toàn! +${POINTS_PER_CORRECT}% 🎉`
    : attempt.score >= 50 ? `Gần đúng nhưng chưa được điểm: cần khớp 100% mới +${POINTS_PER_CORRECT}%. Thử lại nhé!`
    : "Chưa khớp, nghe mẫu rồi thử lại nhé.";

  return (
    <div className="mt-2 space-y-2 text-left" onClick={(e) => e.stopPropagation()}>
      <div className="flex flex-wrap gap-2">
        {mic.micOk && (
          <button type="button" onClick={mic.listen} aria-pressed={mic.listening}
            className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${mic.listening ? "animate-pulse bg-rose-600 text-white" : "bg-white text-primary-dark hover:bg-primary-light"}`}>
            {mic.listening ? "● Đang nghe… bấm để dừng" : attempt?.via === "mic" ? "🎤 Nói lại" : "🎤 Nói"}
          </button>
        )}
        <button type="button" onClick={() => { setWriting((v) => !v); mic.setError(""); }}
          className="rounded-md bg-white/20 px-2.5 py-1 text-[11px] font-bold hover:bg-white/30">✍️ Viết</button>
      </div>
      {!mic.micOk && <p className="text-[11px] opacity-90">Trình duyệt này chưa hỗ trợ micro (nên dùng Chrome hoặc Edge). Hãy bấm ✍️ Viết để trả lời.</p>}
      {mic.listening && <p className="rounded-md bg-white/15 px-2 py-1 text-xs italic">{mic.interim || "Hãy nói câu của bạn bằng tiếng Anh…"}</p>}
      {writing && (
        <form onSubmit={(e) => { e.preventDefault(); submit(typed, "text"); }} className="flex gap-1.5">
          <input autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={500} aria-label="Viết câu trả lời"
            placeholder="Gõ câu của bạn bằng tiếng Anh…" className="min-w-0 flex-1 rounded-md bg-white px-2 py-1 text-xs text-slate-800 outline-none placeholder:text-slate-400" />
          <button type="submit" disabled={!typed.trim()} className="rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-50">Kiểm tra</button>
        </form>
      )}
      {mic.error && <p className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-rose-600">{mic.error}</p>}
      {attempt && result && (
        <div className="rounded-lg bg-white p-2 text-xs text-slate-700">
          <p><span className="text-slate-400">{attempt.via === "mic" ? "Bạn nói:" : "Bạn viết:"}</span> “{attempt.text}”</p>
          <p className="mt-1 font-bold" style={{ color: attempt.score === 100 ? "#059669" : attempt.score >= 50 ? "#d97706" : "#e11d48" }}>
            Khớp {attempt.score}% · {verdict}
          </p>
          <p className="mt-1 leading-5">
            {result.tokens.map((t, k) => (
              <span key={k} className={t.ok ? "text-emerald-700" : "rounded bg-rose-50 px-0.5 text-rose-600 line-through decoration-rose-300"}>{t.w} </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}

// ---------- Nói theo cấu trúc: giữ khung câu, tự đổi thông tin ở ô {…} ----------
/** Dạng viết tắt thường gặp -> dạng đầy đủ, để "I'm tired" và "I am tired" đều khớp. */
const CONTRACTIONS: Record<string, string> = {
  "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is",
  "it's": "it is", "that's": "that is", "what's": "what is", "where's": "where is", "there's": "there is", "here's": "here is",
  "i've": "i have", "you've": "you have", "we've": "we have", "i'll": "i will", "you'll": "you will", "we'll": "we will",
  "i'd": "i would", "you'd": "you would", "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not",
  "aren't": "are not", "wasn't": "was not", "can't": "can not", "cannot": "can not", "won't": "will not", "couldn't": "could not",
  "shouldn't": "should not", "haven't": "have not", "hasn't": "has not", "let's": "let us",
};
const normWords = (s: string) => words(s).flatMap((w) => (CONTRACTIONS[w] ?? w).split(" "));

const SLOT_MAX_WORDS = 6;
type StructureResult = { ok: boolean; fills: string[]; changed: boolean[]; fixed: { w: string; ok: boolean }[] };

/**
 * Chấm câu theo cấu trúc: các từ cố định của mẫu phải có đủ, đúng thứ tự; mỗi ô {…} được điền 1–6 từ bất kỳ
 * (không bắt buộc là từ gợi ý). Ví dụ mẫu "I have a {headache|fever}." chấp nhận "I have a toothache".
 */
export function matchStructure(pattern: string, answer: string): StructureResult {
  const parts = parsePhrase(pattern);
  type Tok = { w: string } | { slot: number; options: string[][] };
  const toks: Tok[] = [];
  let slots = 0;
  for (const p of parts) {
    if ("text" in p) normWords(p.text).forEach((w) => toks.push({ w }));
    else toks.push({ slot: slots++, options: p.options.map(normWords) });
  }
  const ans = normWords(answer);
  const memo = new Map<string, string[][] | null>();
  // Trả về các cụm từ điền vào ô (theo thứ tự) nếu khớp toàn câu, ngược lại null
  const go = (i: number, j: number): string[][] | null => {
    if (i === toks.length) return j === ans.length ? [] : null;
    const key = `${i},${j}`;
    if (memo.has(key)) return memo.get(key)!;
    const t = toks[i];
    let res: string[][] | null = null;
    if ("w" in t) {
      if (ans[j] === t.w) res = go(i + 1, j + 1);
    } else {
      for (let n = 1; n <= SLOT_MAX_WORDS && j + n <= ans.length && !res; n++) {
        const rest = go(i + 1, j + n);
        if (rest) res = [ans.slice(j, j + n), ...rest];
      }
    }
    memo.set(key, res);
    return res;
  };
  const fit = go(0, 0);
  const fixedText = parts.map((p) => ("text" in p ? p.text : " ")).join("");
  const fixed = scoreAnswer(fixedText, answer).tokens;
  if (!fit) return { ok: false, fills: [], changed: [], fixed };
  const slotToks = toks.filter((t): t is Extract<Tok, { slot: number }> => "slot" in t);
  return {
    ok: true,
    fills: fit.map((f) => f.join(" ")),
    changed: fit.map((f, k) => !slotToks[k].options.some((o) => o.join(" ") === f.join(" "))),
    fixed: fixed.map((t) => ({ ...t, ok: true })),
  };
}

/** Một mẫu câu có ô trống: học sinh nói/viết câu của mình theo khung, đổi thông tin tùy ý. */
function StructureCard({ text, id }: { text: string; id: string }) {
  const parts = parsePhrase(text);
  const example = parts.map((p) => ("text" in p ? p.text : p.options[0])).join("");
  const [writing, setWriting] = useState(false);
  const [typed, setTyped] = useState("");
  const [attempt, setAttempt] = useState<{ text: string; via: Attempt["via"]; r: StructureResult } | null>(null);
  const { stop } = useSpeech();
  const submit = (t: string, via: Attempt["via"]) => { if (t.trim()) setAttempt({ text: t.trim(), via, r: matchStructure(text, t) }); };
  const mic = useRecognizer((t) => submit(t, "mic"), () => { stop(); setWriting(false); });
  let slot = 0;

  return (
    <div className="rounded-xl bg-white p-3 text-sm">
      <div className="flex items-start gap-2">
        <SpeakButton text={example} id={id} label="Nghe câu ví dụ" className="bg-slate-50" />
        <div className="min-w-0 flex-1">
          <p className="leading-7">
            {parts.map((p, i) => "text" in p ? <span key={i}>{p.text}</span> : (
              <span key={i} className="mx-0.5 inline-block min-w-14 rounded-md border-b-2 border-dashed border-primary/60 bg-primary-light px-2 text-center font-semibold text-primary">
                ({++slot})
              </span>
            ))}
          </p>
          <div className="mt-1 space-y-0.5 text-xs text-slate-500">
            {parts.filter((p) => !("text" in p)).map((p, k) => (
              <p key={k}>({k + 1}) Gợi ý: {"options" in p && p.options.map((o) => <i key={o} className="mr-1 rounded bg-slate-100 px-1 not-italic text-slate-600">{o}</i>)} <span className="text-primary-dark">hoặc từ khác của em</span></p>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {mic.micOk && (
          <button type="button" onClick={mic.listen} aria-pressed={mic.listening}
            className={`rounded-md px-2.5 py-1 text-xs font-bold ${mic.listening ? "animate-pulse bg-rose-600 text-white" : "bg-primary text-white hover:bg-primary-dark"}`}>
            {mic.listening ? "● Đang nghe… bấm để dừng" : attempt?.via === "mic" ? "🎤 Nói lại" : "🎤 Nói"}
          </button>
        )}
        <button type="button" onClick={() => { setWriting((v) => !v); mic.setError(""); }}
          className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50">✍️ Viết</button>
      </div>
      {mic.listening && <p className="mt-2 rounded-md bg-slate-50 px-2 py-1 text-xs italic text-slate-500">{mic.interim || "Hãy nói câu của em bằng tiếng Anh…"}</p>}
      {writing && (
        <form onSubmit={(e) => { e.preventDefault(); submit(typed, "text"); }} className="mt-2 flex gap-1.5">
          <input autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={300} aria-label="Viết câu theo cấu trúc"
            placeholder="Gõ câu của em theo khung trên…" className="min-w-0 flex-1 rounded-md border border-slate-200 px-2 py-1 text-xs outline-none focus:border-primary/60" />
          <button type="submit" disabled={!typed.trim()} className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white disabled:opacity-50">Kiểm tra</button>
        </form>
      )}
      {mic.error && <p className="mt-2 text-xs font-semibold text-rose-600">{mic.error}</p>}
      {attempt && (
        <div className={`mt-2 rounded-lg p-2 text-xs ${attempt.r.ok ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
          <p><span className="opacity-60">{attempt.via === "mic" ? "Em nói:" : "Em viết:"}</span> “{attempt.text}”</p>
          {attempt.r.ok ? (
            <p className="mt-1 font-bold">
              ✓ Đúng cấu trúc!{" "}
              {attempt.r.fills.map((f, k) => (
                <span key={k} className="mr-1 font-normal">({k + 1}) <b>{f}</b>{attempt.r.changed[k] ? " – em tự đổi thông tin 👏" : ""}</span>
              ))}
            </p>
          ) : (
            <>
              <p className="mt-1 font-bold">Chưa đúng khung câu. Giữ nguyên các từ cố định, chỉ đổi phần trong ô:</p>
              <p className="mt-1 leading-5">
                {attempt.r.fixed.map((t, k) => (
                  <span key={k} className={t.ok ? "text-emerald-700" : "rounded bg-rose-100 px-0.5 font-semibold text-rose-600"}>{t.w} </span>
                ))}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/** Bước "Nói theo cấu trúc": các mẫu câu có ô {…} của vai đang luyện. */
export function StructurePractice({ phrases, idPrefix }: { phrases: string[]; idPrefix: string }) {
  const withSlots = phrases.filter((t) => parsePhrase(t).some((p) => !("text" in p)));
  if (!withSlots.length) return <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">Vai này chưa có mẫu câu có ô thay thế. Sang bước tiếp theo để nhập vai.</p>;
  return <div className="space-y-3">{withSlots.map((t, i) => <StructureCard key={`${idPrefix}-${i}`} id={`${idPrefix}-${i}`} text={t} />)}</div>;
}
