import { useRef, useState } from "react";
import { FadeInLine } from "./components/FadeInLine";
import { ParticleCanvas } from "./components/ParticleCanvas";

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  tx: string;
  ty: string;
  rot: string;
  symbol: string;
  size: string;
  color?: string;
}

const REVEAL_LINES = [
  "Every day with you feels like a gift 💛",
  "I can't wait to make countless more memories together.",
  "You make me smile in ways I never imagined.",
  "Thank you for being my sunshine even on hard days.",
  "Here's to many more months, honey ❤️",
];

export default function App() {
  const [burst, setBurst] = useState<BurstParticle[]>([]);
  const [revealed, setRevealed] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const idCounter = useRef(0);

  const handleSurprise = () => {
    if (revealed) return;
    const btn = btnRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const emojiSymbols = ["💛", "❤️", "✨", "⭐", "💫", "🌟", "💕", "🎊", "🎉"];
    const confettiSymbols = ["■", "●", "◆"];
    const confettiColors = [
      "#f2d79a",
      "#f9a8d4",
      "#c4b5fd",
      "#ffffff",
      "#fde68a",
    ];

    const newParticles: BurstParticle[] = Array.from({ length: 55 }, (_, i) => {
      const angle = (i / 55) * Math.PI * 2 + Math.random() * 0.8;
      const dist = 100 + Math.random() * 150;
      const isConfetti = i % 3 === 0;
      idCounter.current += 1;
      return {
        id: idCounter.current,
        x: cx,
        y: cy,
        tx: `${Math.cos(angle) * dist}px`,
        ty: `${Math.sin(angle) * dist - 30}px`,
        rot: `${Math.random() * 720 - 360}deg`,
        symbol: isConfetti
          ? confettiSymbols[Math.floor(Math.random() * confettiSymbols.length)]
          : emojiSymbols[Math.floor(Math.random() * emojiSymbols.length)],
        size: isConfetti
          ? `${0.6 + Math.random() * 0.5}rem`
          : `${1 + Math.random() * 0.6}rem`,
        color: isConfetti
          ? confettiColors[Math.floor(Math.random() * confettiColors.length)]
          : undefined,
      };
    });

    setBurst(newParticles);
    setTimeout(() => setBurst([]), 2200);
    setTimeout(() => setRevealed(true), 400);
  };

  return (
    <>
      <ParticleCanvas />

      {/* Burst particles */}
      {burst.map((p) => (
        <span
          key={p.id}
          className="particle-burst"
          style={
            {
              left: p.x,
              top: p.y,
              fontSize: p.size,
              color: p.color,
              "--tx": p.tx,
              "--ty": p.ty,
              "--rot": p.rot,
            } as React.CSSProperties
          }
        >
          {p.symbol}
        </span>
      ))}

      <main
        style={{ position: "relative", zIndex: 1 }}
        className="min-h-screen flex flex-col items-center px-4 pb-24"
      >
        {/* ─── OPENING SECTION ─── */}
        <section className="w-full max-w-2xl mx-auto text-center pt-28 pb-16 flex flex-col items-center gap-6">
          <FadeInLine
            tag="h1"
            delay={300}
            className="font-script text-gold-glow"
            style={
              {
                fontSize: "clamp(2.4rem, 7vw, 4.8rem)",
                lineHeight: 1.3,
              } as React.CSSProperties
            }
          >
            It&apos;s been 3 months… and I still can&apos;t believe you&apos;re
            mine.
          </FadeInLine>

          <FadeInLine delay={1200}>
            <div className="divider-gold" />
          </FadeInLine>
        </section>

        {/* ─── MEMORIES SECTION ─── */}
        <section className="w-full max-w-xl mx-auto text-center py-10 flex flex-col items-center gap-7">
          <FadeInLine delay={200} className="section-label">
            Some things I&apos;ll never forget…
          </FadeInLine>

          <FadeInLine
            delay={350}
            className="text-ivory font-serif text-lg md:text-xl italic leading-relaxed px-2"
          >
            &ldquo;That moment when you said &lsquo;but ami to tomar wife
            hoi&rsquo; on our second date… I don&apos;t think I&apos;ll ever
            forget it.&rdquo;
          </FadeInLine>

          <FadeInLine
            delay={550}
            className="text-ivory font-serif text-lg md:text-xl italic leading-relaxed px-2"
          >
            &ldquo;I&apos;ll never forget how you always tried to understand me
            and support me, no matter what.&rdquo;
          </FadeInLine>

          <FadeInLine
            delay={750}
            className="text-ivory font-serif text-lg md:text-xl italic leading-relaxed px-2"
          >
            &ldquo;With you, I feel like the luckiest guy alive.&rdquo;
          </FadeInLine>

          <FadeInLine delay={950}>
            <div className="divider-gold" />
          </FadeInLine>
        </section>

        {/* ─── EMOTIONAL SECTION ─── */}
        <section className="w-full max-w-xl mx-auto text-center py-10 flex flex-col items-center gap-7">
          <FadeInLine
            delay={200}
            className="font-serif font-medium leading-relaxed px-2"
            style={
              {
                fontSize: "clamp(1.15rem, 3vw, 1.4rem)",
                color: "#F2D79A",
              } as React.CSSProperties
            }
          >
            Being with you makes me so happy, and I can&apos;t wait to talk to
            you all the time… I wish we could meet every day.
          </FadeInLine>

          <FadeInLine
            delay={450}
            className="font-serif font-medium leading-relaxed px-2"
            style={
              {
                fontSize: "clamp(1.15rem, 3vw, 1.4rem)",
                color: "#F2D79A",
              } as React.CSSProperties
            }
          >
            You mean more to me than I can ever put into words.
          </FadeInLine>

          <FadeInLine delay={650}>
            <div className="divider-gold" />
          </FadeInLine>
        </section>

        {/* ─── FINAL SECTION ─── */}
        <section className="w-full max-w-xl mx-auto text-center py-10 flex flex-col items-center gap-6">
          <FadeInLine
            delay={200}
            className="text-ivory font-serif text-base md:text-lg leading-relaxed px-2"
          >
            These past 3 months have been the happiest of my life.
          </FadeInLine>

          <FadeInLine
            delay={500}
            className="text-ivory font-serif text-base md:text-lg leading-relaxed px-2"
          >
            Every moment with you makes me feel loved and lucky.
          </FadeInLine>

          <FadeInLine
            delay={800}
            className="text-ivory font-serif text-base md:text-lg leading-relaxed px-2"
          >
            I can&apos;t wait for all the adventures and memories we&apos;ll
            create together.
          </FadeInLine>

          {/* CTA Button */}
          <FadeInLine delay={1100} className="mt-6">
            <button
              type="button"
              ref={btnRef}
              className="btn-surprise"
              onClick={handleSurprise}
              data-ocid="surprise.primary_button"
            >
              click here for a special message
            </button>
          </FadeInLine>

          {/* Reveal lines */}
          {revealed && (
            <div className="reveal-lines-container">
              {REVEAL_LINES.map((line, i) => (
                <p
                  key={line}
                  className="reveal-line"
                  style={{
                    animationDelay: `${i * 0.8}s`,
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          )}
        </section>

        {/* ─── FOOTER ─── */}
        <footer className="mt-16 pb-6 text-center">
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "0.78rem",
              color: "rgba(242, 215, 154, 0.35)",
              letterSpacing: "0.05em",
            }}
          >
            &copy; {new Date().getFullYear()} &mdash; Made with{" "}
            <span style={{ color: "rgba(242, 215, 154, 0.5)" }}>love</span>{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "rgba(242, 215, 154, 0.5)",
                textDecoration: "none",
              }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>
    </>
  );
}
