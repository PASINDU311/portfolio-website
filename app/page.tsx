export default function Home() {
  return (
    <main className="min-h-screen bg-grid-pattern text-white relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Radial Glow Overlay */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#080808]/50 to-[#080808] pointer-events-none" />

      <div className="relative z-10 glass-card p-8 rounded-2xl max-w-md text-center shadow-2xl">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Portfolio Ready 🚀</h1>
        <p className="text-gray-400 text-sm">
          Dark theme grid layout successfully applied!
        </p>
      </div>
    </main>
  );
}