"use client";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#020617]">
      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-30"></div>

      {/* Moving glow balls */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400/20 rounded-full blur-[120px] animate-pulse"></div>

      {/* Floating dots */}
      <div className="particles"></div>
    </div>
  );
}