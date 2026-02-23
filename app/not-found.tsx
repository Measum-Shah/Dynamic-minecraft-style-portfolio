import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#040407] text-zinc-100 flex flex-col items-center justify-center p-6 text-center pointer-events-auto relative z-30">
      <div className="max-w-md w-full bg-[#0d0d12] border-2 border-amber-500/50 p-6 md:p-8 space-y-4 shadow-[0_0_40px_rgba(0,0,0,0.9)]">
        <h1
          className="text-5xl md:text-6xl font-bold text-amber-400"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          404
        </h1>
        <h2
          className="text-lg md:text-xl font-bold text-amber-200 uppercase"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          Lost in the Caves?
        </h2>
        <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
          The tunnel you&apos;re looking for doesn&apos;t exist. Follow your torchlight back to the main cavern!
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-amber-400 text-black text-xs font-bold uppercase hover:bg-amber-300 transition-colors"
            style={{ fontFamily: "var(--font-pixel), monospace" }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
