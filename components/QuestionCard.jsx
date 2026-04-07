export default function QuestionCard({
  instruction,
  label,
  question,
  inputContent,
  submitLabel,
  onSubmit,
  loading,
  children,
  actionHidden = false,
}) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-card">
      <div className="space-y-6">
        <div className="space-y-3 text-center">
          <p className="text-[15px] text-brand-muted">{instruction}</p>
          <div className="space-y-2">
            <p className="text-sm font-medium text-brand-muted">{label}</p>
            <h2 className="text-xl font-medium leading-snug text-brand-text">{question}</h2>
          </div>
        </div>

        {inputContent}
        {children}

        {!actionHidden && (
          <button
            type="button"
            onClick={onSubmit}
            disabled={loading}
            className="w-full rounded-xl bg-brand-primary px-4 py-3 text-base font-medium text-white transition hover:bg-[#4d31ad] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitLabel}
          </button>
        )}
      </div>
    </section>
  );
}
