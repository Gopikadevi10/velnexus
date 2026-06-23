import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

interface Particle {
  x: number; y: number; vx: number; vy: number;
  size: number; alpha: number; alphaDir: number;
  color: string;
}

const COLORS = ["212,175,55", "232,82,10", "0,194,199", "240,165,0"];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    particles.current = Array.from({ length: 70 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.2 + 0.4,
      alpha: Math.random() * 0.5 + 0.08,
      alphaDir: Math.random() > 0.5 ? 0.003 : -0.003,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles.current) {
        p.x += p.vx; p.y += p.vy;
        p.alpha += p.alphaDir;
        if (p.alpha > 0.6 || p.alpha < 0.05) p.alphaDir *= -1;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      }
      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const dx = particles.current[i].x - particles.current[j].x;
          const dy = particles.current[i].y - particles.current[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(240,165,0,${0.06 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles.current[i].x, particles.current[i].y);
            ctx.lineTo(particles.current[j].x, particles.current[j].y);
            ctx.stroke();
          }
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(animRef.current); };
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", backgroundColor: "#080C14",
    }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }} />

      {/* Orbs matching logo colors */}
      <div style={{
        position: "absolute", top: "10%", left: "5%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(232,82,10,0.08) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(50px)",
        animation: "orbPulse 7s ease-in-out infinite", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "5%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(0,194,199,0.06) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(60px)",
        animation: "orbPulse 9s ease-in-out infinite reverse", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)",
        width: "600px", height: "300px",
        background: "radial-gradient(ellipse, rgba(240,165,0,0.05) 0%, transparent 70%)",
        filter: "blur(40px)", zIndex: 0, pointerEvents: "none",
      }} />

      <style>{`
        @keyframes orbPulse { 0%,100%{transform:scale(1) translateY(0);opacity:.6} 50%{transform:scale(1.2) translateY(-25px);opacity:1} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(45px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounceScroll { 0%,100%{transform:translateY(0)} 50%{transform:translateY(9px)} }
        @keyframes fireShimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes logoFloat { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-12px) rotate(2deg)} }
        @keyframes tiltCard { 0%,100%{transform:rotate(3deg) translateY(0)} 50%{transform:rotate(3deg) translateY(-8px)} }
        @keyframes tiltCard2 { 0%,100%{transform:rotate(-2.5deg) translateY(0)} 50%{transform:rotate(-2.5deg) translateY(-10px)} }
      `}</style>

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 1,
        textAlign: "center", padding: "0 1.5rem", maxWidth: "860px",
      }}>
        {/* Logo mark */}
        <div style={{
          display: "flex", justifyContent: "center", marginBottom: "2rem",
          animation: "fadeUp 0.7s ease both", animationDelay: "0.05s",
        }}>
          <img src="/logo.png" alt="VelNexus Design Solutions"
            style={{
              height: "clamp(80px, 14vw, 130px)",
              objectFit: "contain",
              filter: "drop-shadow(0 0 30px rgba(232,82,10,0.35)) drop-shadow(0 0 60px rgba(240,165,0,0.2))",
              animation: "logoFloat 5s ease-in-out infinite",
            }} />
        </div>

        {/* Eyebrow */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.6rem",
          border: "1px solid rgba(240,165,0,0.25)", padding: "0.35rem 1.2rem",
          borderRadius: "100px", marginBottom: "1.8rem",
          animation: "fadeUp 0.8s ease both", animationDelay: "0.15s",
          background: "rgba(240,165,0,0.04)",
        }}>
          <span style={{
            color: "#F0A500", fontSize: "0.72rem",
            letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 600,
          }}>
            Creative + Engineering Studio
          </span>
        </div>

        {/* Heading */}
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2.5rem, 8vw, 6rem)",
          fontWeight: 900, lineHeight: 1.06,
          margin: "0 0 0.5rem",
          animation: "fadeUp 0.8s ease both", animationDelay: "0.25s",
        }}>
          <span style={{
            background: "linear-gradient(135deg, #E8520A 0%, #F0A500 40%, #FFCC44 65%, #F0A500 100%)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            animation: "fireShimmer 4s linear infinite",
            display: "block",
          }}>VelNexus</span>
          <span style={{ color: "#ffffff", display: "block", fontSize: "clamp(1.5rem, 4.5vw, 3.2rem)", fontWeight: 700 }}>
            Design Solutions
          </span>
        </h1>

        {/* N = Nexus */}
        <div style={{
          display: "inline-block",
          background: "rgba(0,194,199,0.08)", border: "1px solid rgba(0,194,199,0.2)",
          borderRadius: "3px", padding: "0.3rem 1rem", marginBottom: "1.5rem",
          animation: "fadeUp 0.8s ease both", animationDelay: "0.35s",
        }}>
          <span style={{ color: "#00C2C7", fontSize: "0.72rem", letterSpacing: "0.15em", fontWeight: 500 }}>
            N stands for <strong style={{ fontWeight: 700, letterSpacing: "0.2em" }}>NEXUS</strong> — the connection between creativity & engineering
          </span>
        </div>

        {/* Tagline */}
        <p style={{
          color: "rgba(255,255,255,0.55)",
          fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
          fontWeight: 300, letterSpacing: "0.04em",
          marginBottom: "3rem",
          animation: "fadeUp 0.8s ease both", animationDelay: "0.45s",
        }}>
          Engineering Ideas.{" "}
          <span style={{ color: "#F0A500" }}>Designing Experiences.</span>
        </p>

        {/* CTAs */}
        <div style={{
          display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap",
          animation: "fadeUp 0.8s ease both", animationDelay: "0.55s",
        }}>
          <HeroBtn primary onClick={() => scrollTo("services")} label="Explore Our Work" />
          <HeroBtn primary={false} onClick={() => scrollTo("contact")} label="Get In Touch" />
        </div>
      </div>

      {/* Floating image cards — desktop XL only */}
      {/* Floating image cards — desktop XL only */}
<div
  className="hidden xl:flex"
  style={{
    position: "absolute",
    right: "3%",
    top: "50%",
    transform: "translateY(-50%)",
    flexDirection: "column",
    gap: "1rem",
    zIndex: 1,
    animation: "fadeUp 1s ease both",
    animationDelay: "0.7s",
  }}
>
  <div
    style={{
      width: "175px",
      height: "115px",
      borderRadius: "6px",
      overflow: "hidden",
      border: "1px solid rgba(240,165,0,0.25)",
      boxShadow:
        "0 16px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,82,10,0.1)",
      animation: "tiltCard 6s ease-in-out infinite",
    }}
  >
    <img
      src="https://images.unsplash.com/photo-1593720213428-28a5b9e94613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80"
      alt="Code on dark monitor"
      data-unsplash-id="eYpcLDXHVb0"
      data-unsplash-author="Ferenc Almasi"
      data-unsplash-query="web development UI design dark laptop screen code"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "brightness(0.7) saturate(1.2)",
      }}
    />
  </div>

  <div
    style={{
      width: "175px",
      height: "115px",
      borderRadius: "6px",
      overflow: "hidden",
      border: "1px solid rgba(0,194,199,0.2)",
      boxShadow: "0 16px 50px rgba(0,0,0,0.6)",
      animation: "tiltCard2 7s ease-in-out infinite",
    }}
  >
    <img
      src="https://images.unsplash.com/photo-1769147339214-076740872485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80"
      alt="Engineering blueprints"
      data-unsplash-id="SRqJ3eli-4I"
      data-unsplash-author="EnCata PD"
      data-unsplash-query="mechanical engineering CAD technical drawing industrial"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "brightness(0.65)",
      }}
    />
  </div>
</div>

<div
  className="hidden xl:block"
  style={{
    position: "absolute",
    left: "3%",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 1,
    animation: "fadeUp 1s ease both",
    animationDelay: "0.8s",
  }}
>
  <div
    style={{
      width: "155px",
      height: "200px",
      borderRadius: "6px",
      overflow: "hidden",
      border: "1px solid rgba(232,82,10,0.2)",
      boxShadow: "0 20px 60px rgba(0,0,0,0.65)",
      animation: "tiltCard 8s ease-in-out infinite",
    }}
  >
    <img
      src="https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80"
      alt="Developer at multiple screens"
      data-unsplash-id="fdGTi4IcaJc"
      data-unsplash-author="Abu Saeid"
      data-unsplash-query="creative digital design agency dark professional workspace"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "brightness(0.6)",
      }}
    />
  </div>
</div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2.5rem", left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem",
        cursor: "pointer", animation: "bounceScroll 2s ease-in-out infinite", zIndex: 1,
      }} onClick={() => scrollTo("about")}>
        <span style={{ color: "rgba(240,165,0,0.45)", fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <ChevronDown size={18} color="rgba(240,165,0,0.45)" />
      </div>
    </section>
  );
}

function HeroBtn({ primary, onClick, label }: { primary: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} style={{
      padding: "0.9rem 2.2rem",
      border: primary ? "none" : "1px solid rgba(240,165,0,0.6)",
      borderRadius: "3px",
      fontSize: "0.85rem", fontWeight: 600,
      letterSpacing: "0.1em", textTransform: "uppercase",
      cursor: "pointer", fontFamily: "'Inter', sans-serif",
      transition: "all 0.25s ease",
      background: primary
        ? "linear-gradient(135deg, #E8520A, #F0A500, #FFCC44)"
        : "transparent",
      color: primary ? "#080C14" : "#F0A500",
      boxShadow: primary ? "0 8px 30px rgba(232,82,10,0.3)" : "none",
    }}
      onMouseEnter={(e) => {
        const b = e.currentTarget;
        b.style.transform = "translateY(-2px)";
        b.style.boxShadow = primary ? "0 14px 40px rgba(232,82,10,0.45)" : "0 8px 30px rgba(240,165,0,0.15)";
        if (!primary) b.style.background = "rgba(240,165,0,0.07)";
      }}
      onMouseLeave={(e) => {
        const b = e.currentTarget;
        b.style.transform = "translateY(0)";
        b.style.boxShadow = primary ? "0 8px 30px rgba(232,82,10,0.3)" : "none";
        if (!primary) b.style.background = "transparent";
      }}>
      {label}
    </button>
  );
}
