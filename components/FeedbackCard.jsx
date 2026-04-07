const toneMap = {
  perfect: {
    shell: "border-brand-success bg-green-50",
    title: "text-brand-success",
  },
  acceptable: {
    shell: "border-amber-400 bg-amber-50",
    title: "text-amber-700",
  },
  minor_errors: {
    shell: "border-amber-400 bg-amber-50",
    title: "text-amber-700",
  },
  wrong_pronoun: {
    shell: "border-brand-danger bg-red-50",
    title: "text-brand-danger",
  },
  wrong_preposition: {
    shell: "border-brand-danger bg-red-50",
    title: "text-brand-danger",
  },
  wrong: {
    shell: "border-brand-danger bg-red-50",
    title: "text-brand-danger",
  },
};

function StatusPill({ ok, label }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        ok ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      }`}
    >
      {label}
    </span>
  );
}

export default function FeedbackCard({ result, verdict, mode, question, polarity }) {
  if (!result || !verdict) return null;

  const tone = toneMap[result.verdict] || toneMap.wrong;

  return (
    <section className={`rounded-2xl border p-5 shadow-sm ${tone.shell}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className={`text-lg font-semibold ${tone.title}`}>{verdict.label}</h3>
          {result.xpEarned ? <span className="text-sm font-semibold text-brand-primary">+{result.xpEarned} XP</span> : null}
        </div>

        {mode === "respond" && (
          <div className="flex flex-wrap gap-2">
            <StatusPill ok={result.en_y_correct} label={`${result.en_y_correct ? "Yes" : "No"} en/y`} />
            <StatusPill
              ok={result.native_would_understand}
              label={`${result.native_would_understand ? "Clear" : "Not clear"}`}
            />
          </div>
        )}

        {mode === "transform" && result.en_y_correct !== undefined && (
          <div className="flex flex-wrap gap-2">
            <StatusPill ok={result.en_y_correct} label={`${result.en_y_correct ? "Yes" : "No"} en/y`} />
            <StatusPill
              ok={result.native_would_understand}
              label={`${result.native_would_understand ? "Clear" : "Not clear"}`}
            />
          </div>
        )}

        {mode === "fill" && (
          <div className="flex flex-wrap gap-2">
            <StatusPill
              ok={result.correct_preposition}
              label={`${result.correct_preposition ? "Yes" : "No"} preposition`}
            />
            <StatusPill
              ok={result.native_would_understand}
              label={`${result.native_would_understand ? "Clear" : "Not clear"}`}
            />
          </div>
        )}

        {mode === "respond" && question?.concept ? (
          <div className="inline-flex w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
            {question.concept}
          </div>
        ) : null}
        {mode === "fill" && question ? (
          <div className="inline-flex w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
            {question.pronoun} = {question.verb}
          </div>
        ) : null}
        {mode === "transform" && question ? (
          <div className="inline-flex w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
            {question.pronoun} - {question.verb}
          </div>
        ) : null}

        {mode === "respond" && question?.promptEn ? (
          <div className="rounded-xl bg-white/75 p-4 text-sm leading-6 text-brand-text">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">English</p>
            <p>Q: {question.promptEn}</p>
            <p>A: {polarity === "positif" ? question.posEn || "" : question.negEn || ""}</p>
          </div>
        ) : null}

        {mode === "transform" && question?.originalEn ? (
          <div className="rounded-xl bg-white/75 p-4 text-sm leading-6 text-brand-text">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">English</p>
            <p>Original: {question.originalEn}</p>
            <p>Answer: {question.answerEn}</p>
          </div>
        ) : null}

        {mode === "fill" && question?.sentenceEn ? (
          <div className="rounded-xl bg-white/75 p-4 text-sm leading-6 text-brand-text">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">English</p>
            <p>{question.sentenceEn}</p>
          </div>
        ) : null}

        {mode === "story" && question?.textEn ? (
          <div className="rounded-xl bg-white/75 p-4 text-sm leading-6 text-brand-text">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">English</p>
            <p>{question.textEn}</p>
          </div>
        ) : null}

        {(mode === "respond" || mode === "transform") && result.corrected_sentence && result.verdict !== "perfect" ? (
          <div className="rounded-xl bg-white/85 p-4 text-sm leading-6 text-brand-text">
            <span className="font-semibold">Correction:</span> {result.corrected_sentence}
          </div>
        ) : null}

        {(mode === "respond" || mode === "transform") && result.ref ? (
          <p className="text-sm leading-6 text-brand-text">
            <span className="font-semibold">Modele:</span> {result.ref}
          </p>
        ) : null}

        {mode === "fill" && result.examples ? (
          <p className="text-sm leading-6 text-brand-text">
            <span className="font-semibold">Examples:</span> {result.examples.join(" · ")}
          </p>
        ) : null}

        {mode === "story" && result.details?.length > 0 ? (
          <div className="rounded-xl bg-white/85 p-4 text-sm leading-6 text-brand-text">
            <p className="mb-1 font-semibold">Answers:</p>
            {result.details.map(item => (
              <p key={`${item.num}-${item.answer}`}>({item.num}) {item.answer}</p>
            ))}
          </div>
        ) : null}

        {result.feedback_fr ? <p className="text-sm leading-6 text-brand-text">{result.feedback_fr}</p> : null}
        {result.feedback_en ? <p className="text-sm leading-6 text-brand-muted">{result.feedback_en}</p> : null}

        {result.corrections?.length > 0 ? (
          <div className="border-t border-black/10 pt-3 text-sm leading-6 text-brand-text">
            {result.corrections.map((correction, index) => (
              <p key={`${correction}-${index}`}>→ {correction}</p>
            ))}
          </div>
        ) : null}

        {result.isOffline ? (
          <div className="rounded-xl bg-white/85 p-4 text-sm leading-6 text-brand-muted">
            <p className="font-semibold text-brand-text">Offline mode</p>
            <p>Checking structure only, not full contextual correctness.</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
