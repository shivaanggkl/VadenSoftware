import Image from "next/image";
import Link from "next/link";

const games = [
  {
    name: "Airport Chaos",
    href: "/airport-chaos",
    status: "Coming soon for iOS",
    description: "Fly above the city, take on missions or challenge another pilot in Sky Duel.",
  },
  {
    name: "RETAKE Party",
    href: "/retake-party",
    status: "Coming to iPhone",
    description: "Pass one iPhone around. Each player has five seconds to remember a photo and recreate it from memory.",
  },
];

function PhotoStack() {
  return (
    <div aria-hidden="true" className="relative grid aspect-[40/21] place-items-center overflow-hidden bg-linear-to-br from-[#b6c9ff] via-[#8869ee] to-[#4329a8]">
      <div className="absolute w-[34%] -translate-x-[45%] -rotate-12 rounded-[8%] border-[6px] border-white bg-[#ffb577] shadow-xl aspect-square" />
      <div className="absolute w-[34%] translate-x-[45%] rotate-12 rounded-[8%] border-[6px] border-white bg-[#a1eedb] shadow-xl aspect-square" />
      <div className="relative grid aspect-square w-[35%] -rotate-3 place-items-center rounded-[8%] border-[6px] border-white bg-night shadow-2xl">
        <span className="absolute size-[72%] rounded-full bg-linear-to-tr from-electric to-violet" />
        <span className="relative -rotate-6 text-[clamp(1.4rem,4vw,4rem)] font-black italic tracking-tighter drop-shadow-lg">RETAKE</span>
      </div>
    </div>
  );
}

export function ProductGrid() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {games.map((game) => (
        <Link key={game.href} href={game.href} className="group overflow-hidden rounded-3xl border border-white/15 bg-white/5 transition-colors hover:border-white/50 hover:bg-white/10">
          {game.href === "/airport-chaos" ? (
            <Image unoptimized src="/airport-chaos/airport-chaos-share-v6.jpg" alt="" width={1200} height={630} className="w-full" />
          ) : <PhotoStack />}
          <div className="p-6 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#bfcbff]">{game.status}</p>
            <h2 className="mt-3 flex items-center justify-between text-2xl font-semibold tracking-tight lg:text-4xl">
              {game.name}
              <span aria-hidden="true" className="text-white/70 group-hover:text-white">→</span>
            </h2>
            <p className="mt-3 max-w-lg leading-relaxed text-white/75">{game.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
