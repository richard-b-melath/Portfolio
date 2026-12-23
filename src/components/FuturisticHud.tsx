/** Scroll progress along the top edge. */
export const FuturisticHud = ({ scrollProgress }: { scrollProgress: number }) => (
  <div className="fixed top-0 left-0 right-0 h-1.5 z-[60] pointer-events-none" aria-hidden="true">
    <div
      className="h-full bg-role text-white border-b-2 border-ink/25 origin-left"
      style={{ transform: `scaleX(${scrollProgress / 100})` }}
    />
  </div>
);
