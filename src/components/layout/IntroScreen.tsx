type IntroScreenProps = { done: boolean; onSkip: () => void };

export function IntroScreen({ done, onSkip }: IntroScreenProps) {
  return (
    <div
      aria-hidden="true"
      onClick={onSkip}
      className={`fixed inset-0 z-200 flex cursor-pointer flex-col items-center justify-center bg-signal text-night [transition:transform_.9s_cubic-bezier(.76,0,.24,1)] ${
        done ? 'pointer-events-none [transform:translateY(-102%)]' : ''
      }`}
    >
      <div className="animate-[intro-word_.7s_.15s_forwards] font-serif text-[clamp(72px,12vw,170px)] leading-[.8] opacity-0">MSCI</div>
      <div className="mt-[35px] mb-[22px] h-px w-[min(300px,60vw)] overflow-hidden bg-night/25">
        <span className="block h-full animate-[intro-line_1.1s_.2s_forwards] bg-night [transform:translateX(-100%)]" />
      </div>
      <p className="text-[13px] font-bold tracking-[.18em] uppercase">Du grain au pain, ivoirien.</p>
    </div>
  );
}
