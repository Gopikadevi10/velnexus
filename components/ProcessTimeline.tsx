import React, { useRef, useEffect, useState } from "react";
import { Search, PenTool, Code2, Rocket, HeartHandshake } from "lucide-react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

type Step = {
  num: string;
  Icon: React.FC<{ size?: number; strokeWidth?: number; color?: string; style?: React.CSSProperties }>;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    num: "01",
    Icon: Search,
    title: "Discover",
    description:
      "Deep-dive into your brand, goals, audience, and project requirements through structured discovery sessions.",
  },
  {
    num: "02",
    Icon: PenTool,
    title: "Design",
    description:
      "Craft meticulous concepts and prototypes that balance aesthetic excellence with functional intent.",
  },
  {
    num: "03",
    Icon: Code2,
    title: "Develop",
    description:
      "Execute the approved design with technical precision, whether digital code or engineering drawings.",
  },
  {
    num: "04",
    Icon: Rocket,
    title: "Deliver",
    description:
      "Present polished, production-ready deliverables with thorough documentation and handover support.",
  },
  {
    num: "05",
    Icon: HeartHandshake,
    title: "Support",
    description:
      "Remain your trusted partner beyond delivery — available for revisions, updates, and future engagements.",
  },
];

export default function ProcessTimeline() {
  const { ref, visible } = useInView();

  return (
    <section
      id="process"
      style={{
        padding: "8rem 1.5rem",
        backgroundColor: "rgba(255,255,255,0.01)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "5rem",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        >
          <span
            style={{
              color: "#F0A500",
              fontSize: "0.75rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            How We Work
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              color: "#ffffff",
              marginTop: "1rem",
              marginBottom: "1rem",
            }}
          >
            Our <span style={{ color: "#F0A500" }}>Process</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "1rem",
              maxWidth: "480px",
              margin: "0 auto",
              fontWeight: 300,
            }}
          >
            A refined five-stage methodology that consistently delivers
            exceptional results.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:block">
          <DesktopTimeline steps={steps} visible={visible} />
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden">
          <MobileTimeline steps={steps} visible={visible} />
        </div>
      </div>
    </section>
  );
}

function DesktopTimeline({
  steps,
  visible,
}: {
  steps: Step[];
  visible: boolean;
}) {
  return (
    <div style={{ position: "relative" }}>
      {/* Connecting line */}
      <div
        style={{
          position: "absolute",
          top: "40px",
          left: "10%",
          right: "10%",
          height: "1px",
          background: "rgba(255,255,255,0.06)",
          zIndex: 0,
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #F0A500, #FFCC44, #F0A500)",
            width: visible ? "100%" : "0%",
            transition: "width 1.5s ease 0.5s",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${steps.length}, 1fr)`,
          gap: "1rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {steps.map((step, i) => (
          <DesktopStepCard key={step.num} step={step} index={i} visible={visible} />
        ))}
      </div>
    </div>
  );
}

function DesktopStepCard({
  step,
  index,
  visible,
}: {
  step: (typeof steps)[0];
  index: number;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const { Icon } = step;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
        transitionDelay: `${0.2 + index * 0.15}s`,
      }}
    >
      {/* Circle node */}
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: hovered
            ? "linear-gradient(135deg, #F0A500, #FFCC44)"
            : "rgba(240,165,0,0.08)",
          border: hovered
            ? "2px solid #F0A500"
            : "2px solid rgba(240,165,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "2rem",
          transition: "all 0.35s ease",
          boxShadow: hovered ? "0 0 30px rgba(240,165,0,0.4)" : "none",
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
      >
        <Icon
          size={26}
          color={hovered ? "#0A0A0A" : "#F0A500"}
          strokeWidth={1.5}
          style={{ transition: "color 0.3s" }}
        />
      </div>

      {/* Content card */}
      <div
        style={{
          background: hovered
            ? "rgba(240,165,0,0.06)"
            : "rgba(255,255,255,0.02)",
          border: hovered
            ? "1px solid rgba(240,165,0,0.25)"
            : "1px solid rgba(255,255,255,0.05)",
          borderRadius: "4px",
          padding: "1.5rem",
          textAlign: "center",
          transition: "all 0.35s ease",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          backdropFilter: "blur(10px)",
          width: "100%",
        }}
      >
        <div
          style={{
            color: "rgba(240,165,0,0.4)",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            marginBottom: "0.4rem",
          }}
        >
          {step.num}
        </div>
        <h4
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: "0.6rem",
          }}
        >
          {step.title}
        </h4>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.8rem",
            lineHeight: 1.65,
            fontWeight: 300,
          }}
        >
          {step.description}
        </p>
      </div>
    </div>
  );
}

function MobileTimeline({
  steps,
  visible,
}: {
  steps: Step[];
  visible: boolean;
}) {
  return (
    <div style={{ position: "relative", paddingLeft: "2.5rem" }}>
      {/* Vertical line */}
      <div
        style={{
          position: "absolute",
          left: "19px",
          top: "0",
          bottom: "0",
          width: "1px",
          background: "rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            width: "100%",
            background: "linear-gradient(180deg, #F0A500, #FFCC44)",
            height: visible ? "100%" : "0%",
            transition: "height 1.5s ease 0.5s",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {steps.map((step, i) => (
          <MobileStepCard key={step.num} step={step} index={i} visible={visible} />
        ))}
      </div>
    </div>
  );
}

function MobileStepCard({
  step,
  index,
  visible,
}: {
  step: (typeof steps)[0];
  index: number;
  visible: boolean;
}) {
  const { Icon } = step;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "1.5rem",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-30px)",
        transition: "all 0.6s ease",
        transitionDelay: `${0.2 + index * 0.15}s`,
        position: "relative",
      }}
    >
      {/* Dot */}
      <div
        style={{
          position: "absolute",
          left: "-2.5rem",
          top: "1rem",
          width: "38px",
          height: "38px",
          borderRadius: "50%",
          background: "rgba(240,165,0,0.1)",
          border: "1.5px solid rgba(240,165,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={16} color="#F0A500" strokeWidth={1.5} />
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "4px",
          padding: "1.5rem",
          flex: 1,
        }}
      >
        <div
          style={{
            color: "rgba(240,165,0,0.4)",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            marginBottom: "0.3rem",
          }}
        >
          {step.num}
        </div>
        <h4
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: "0.5rem",
          }}
        >
          {step.title}
        </h4>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.85rem",
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          {step.description}
        </p>
      </div>
    </div>
  );
}
