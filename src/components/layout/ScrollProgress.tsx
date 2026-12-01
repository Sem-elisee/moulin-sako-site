type ScrollProgressProps = { progress: number };

export function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div
      className="fixed top-0 right-0 left-0 z-110 h-[3px] origin-left bg-signal"
      style={{ transform: `scaleX(${progress / 100})` }}
    />
  );
}
