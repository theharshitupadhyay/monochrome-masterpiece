const SectionDivider = () => {
  return (
    <div className="relative w-full py-8 md:py-12 overflow-hidden bg-background">
      {/* Animated lines */}
      <div className="relative h-px w-full bg-border/40 overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-neon to-transparent animate-divider-left" />
      </div>
      <div className="relative h-px w-full bg-border/40 overflow-hidden mt-3">
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[hsl(var(--accent-blue))] to-transparent animate-divider-right" />
      </div>
      <div className="relative h-px w-full bg-border/40 overflow-hidden mt-3">
        <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[hsl(var(--accent-red))] to-transparent animate-divider-left" style={{ animationDuration: "4s" }} />
      </div>
    </div>
  );
};

export default SectionDivider;
