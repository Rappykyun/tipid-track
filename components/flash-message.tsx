export function FlashMessage({
  ok,
  error,
}: {
  ok?: string;
  error?: string;
}) {
  if (!ok && !error) {
    return null;
  }

  return (
    <div
      className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium ${
        error
          ? "border-[#f0cad8] bg-[#fff4f8] text-[#7d274a]"
          : "border-[#b8e6cc] bg-[#f0fdf4] text-[#166534]"
      }`}
    >
      <span className="flex-shrink-0 text-base">{error ? "\u26A0" : "\u2713"}</span>
      <span>{error ?? ok}</span>
    </div>
  );
}
