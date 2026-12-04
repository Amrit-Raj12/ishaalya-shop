
interface BrandLoaderProps {
  message?: string;
  fullScreen?: boolean;
}

export function BrandLoader({
  message = "Preparing your experience...",
  fullScreen = false,
}: BrandLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex w-full flex-col items-center justify-center bg-surface px-6 ${
        fullScreen ? "min-h-dvh" : "min-h-[65svh]"
      }`}
    >
      <div className="relative flex size-24 items-center justify-center">
        {/* Outer decorative ring */}
        <div className="absolute inset-0 rounded-full border border-[#E7C98F]/50" />

        {/* Animated ring */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#B89454] motion-safe:animate-spin" />

        {/* Inner diamond */}
        <div className="absolute size-12 rotate-45 border border-[#B89454]/70" />

        {/* Brand monogram */}
        <span className="font-[family-name:var(--font-playfair)] text-4xl text-[#2A0006]">
          I
        </span>
      </div>

      <h2 className="mt-8 font-[family-name:var(--font-playfair)] text-xl tracking-[0.35em] text-[#2A0006]">
        ISHAALYA
      </h2>

      <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#94743C]">
        Unstitched Atelier
      </p>

      <div
        aria-hidden="true"
        className="relative mt-8 h-px w-28 overflow-hidden bg-[#E7C98F]/40"
      >
        <div className="absolute inset-y-0 left-0 w-1/2 bg-[#B89454] motion-safe:animate-[ishaalya-loading_1.5s_ease-in-out_infinite]" />
      </div>

      <p className="mt-5 text-sm text-on-surface-variant">
        {message}
      </p>
    </div>
  );
}
