import { useState, useRef, useEffect } from "react";
import { Monitor, Settings, CheckCircle } from "lucide-react";

function useInView(threshold = 0.1) {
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

const digitalServices = [
  "Website Design & Development",
  "Website Redesign",
  "UI/UX Design",
  "Logo Design",
  "Brand Identity & Social Media Creatives",
];

const engineeringServices = [
  "Mechanical 2D Drawings",
  "Industrial Product Design",
  "Technical Documentation",
  "CAD-based Manufacturing Drawings",
];

export default function Services() {
  const { ref, visible } = useInView();

  return (
    <section id="services" style={{ padding: "8rem 1.5rem", position: "relative", backgroundColor: "rgba(255,255,255,0.008)" }}>
      <div style={{
        position: "absolute", top: "50%", right: "-150px",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(0,194,199,0.04) 0%, transparent 70%)",
        borderRadius: "50%", transform: "translateY(-50%)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <div style={{
          textAlign: "center", marginBottom: "5rem",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <div style={{ width: "32px", height: "1px", background: "rgba(232,82,10,0.5)" }} />
            <span style={{ color: "#F0A500", fontSize: "0.72rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600 }}>
              What We Do
            </span>
            <div style={{ width: "32px", height: "1px", background: "rgba(232,82,10,0.5)" }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800,
            color: "#ffffff", marginBottom: "1rem",
          }}>
            Our{" "}
            <span style={{
              background: "linear-gradient(135deg, #E8520A, #F0A500)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Services</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1rem", maxWidth: "500px", margin: "0 auto", fontWeight: 300 }}>
            Two distinct disciplines united by the VelNexus standard of excellence.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }} className="md:grid-cols-2">
          <ServiceCard
            Icon={Monitor}
            title="Website, Logo & Branding Solutions"
            subtitle="Digital Design Excellence"
            description="Crafting compelling digital presences that captivate audiences and communicate your brand's unique story with precision and artistry."
            services={digitalServices}
            imageUrl="https://images.unsplash.com/photo-1593720213428-28a5b9e94613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
            imageAlt="Code on dark monitor screen"
            imageAttr={{ id: "eYpcLDXHVb0", author: "Ferenc Almasi", query: "web development UI design dark laptop screen code" }}
            accentColor="#F0A500"
            delay={0} visible={visible}
          />
          <ServiceCard
            Icon={Settings}
            title="Manufacturing Product 2D Modeling"
            subtitle="Engineering Precision"
            description="Delivering meticulous technical drawings and industrial product designs that bridge creative vision with manufacturing reality."
            services={engineeringServices}
            confidential
            imageUrl="https://images.unsplash.com/photo-1581092335331-5e00ac65e934?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
            imageAlt="Agricultural robot engineering designs"
            imageAttr={{ id: "Na86iQQOAOQ", author: "ThisisEngineering", query: "industrial mechanical engineering product design precision" }}
            accentColor="#00C2C7"
            delay={0.15} visible={visible}
          />
        </div>

        {/* Bottom cinematic banner */}
        <div style={{
          marginTop: "3rem", borderRadius: "8px", overflow: "hidden",
          border: "1px solid rgba(240,165,0,0.12)", position: "relative",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.9s ease 0.4s",
        }}>
          <img src="https://images.unsplash.com/photo-1769152683420-f4eff91cb30b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400&q=80"
            alt="Metal components on engineering blueprints"
            data-unsplash-id="qCmbTEsdvOw" data-unsplash-author="EnCata PD"
            data-unsplash-query="mechanical engineering CAD technical drawing industrial"
            style={{ width: "100%", height: "260px", objectFit: "cover", display: "block", filter: "brightness(0.45) contrast(1.1) saturate(0.7)" }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(90deg, rgba(8,12,20,0.9) 0%, rgba(8,12,20,0.3) 50%, rgba(8,12,20,0.9) 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: "0.75rem", textAlign: "center", padding: "2rem",
          }}>
            <span style={{ color: "#F0A500", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>
              Precision At Every Scale
            </span>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.3rem, 3vw, 2rem)", fontWeight: 700, color: "#ffffff", margin: 0,
            }}>
              From Concept to Creation — VelNexus Delivers
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  Icon, title, subtitle, description, services, confidential,
  imageUrl, imageAlt, imageAttr, accentColor, delay, visible,
}: {
  Icon: React.ElementType; title: string; subtitle: string; description: string;
  services: string[]; confidential?: boolean;
  imageUrl: string; imageAlt: string;
  imageAttr: { id: string; author: string; query: string };
  accentColor: string; delay: number; visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      background: hovered ? `rgba(240,165,0,0.04)` : "rgba(255,255,255,0.02)",
      border: hovered ? `1px solid ${accentColor}44` : "1px solid rgba(255,255,255,0.06)",
      backdropFilter: "blur(30px)", borderRadius: "8px", overflow: "hidden",
      transition: "all 0.4s ease", cursor: "default",
      transform: visible ? (hovered ? "translateY(-6px)" : "translateY(0)") : "translateY(60px)",
      opacity: visible ? 1 : 0,
      boxShadow: hovered ? `0 30px 80px rgba(0,0,0,0.4), 0 0 0 1px ${accentColor}22` : "0 8px 30px rgba(0,0,0,0.4)",
      transitionDelay: `${delay}s`,
    }}>
      {/* Image header */}
      <div style={{ position: "relative", height: "210px", overflow: "hidden" }}>
        <img src={imageUrl} alt={imageAlt}
          data-unsplash-id={imageAttr.id} data-unsplash-author={imageAttr.author}
          data-unsplash-query={imageAttr.query}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            filter: "brightness(0.5) contrast(1.08) saturate(0.9)",
            transition: "transform 0.6s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 25%, rgba(8,12,20,0.96) 100%)" }} />

        {/* Icon on image */}
        <div style={{
          position: "absolute", top: "1.2rem", left: "1.5rem",
          width: "52px", height: "52px",
          background: "rgba(8,12,20,0.75)", backdropFilter: "blur(12px)",
          border: `1px solid ${accentColor}55`, borderRadius: "4px",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.3s ease",
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}>
          <Icon size={24} color={accentColor} strokeWidth={1.5} />
        </div>

        {/* Subtitle badge */}
        <div style={{
          position: "absolute", top: "1.5rem", right: "1.5rem",
          color: accentColor, fontSize: "0.62rem", letterSpacing: "0.2em",
          textTransform: "uppercase", fontWeight: 600,
          background: "rgba(8,12,20,0.7)", backdropFilter: "blur(8px)",
          padding: "0.25rem 0.6rem", borderRadius: "2px",
          border: `1px solid ${accentColor}33`,
        }}>
          {subtitle}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "2rem 2.2rem 2.5rem" }}>
        <h3 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "1.4rem",
          fontWeight: 700, color: "#ffffff", marginBottom: "0.85rem", lineHeight: 1.3,
        }}>
          {title}
        </h3>
        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", lineHeight: 1.75, marginBottom: "1.8rem", fontWeight: 300 }}>
          {description}
        </p>
        <div style={{ height: "1px", background: `linear-gradient(90deg, ${accentColor}55, transparent)`, marginBottom: "1.5rem" }} />
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {services.map((s) => (
            <li key={s} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.45rem 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <CheckCircle size={14} color={accentColor} strokeWidth={2} />
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.88rem" }}>{s}</span>
            </li>
          ))}
          {confidential && (
            <li style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem 0" }}>
              <CheckCircle size={14} color={accentColor} strokeWidth={2} />
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.88rem" }}>Confidential Client Projects</span>
              <span style={{
                background: "linear-gradient(135deg, #E8520A, #F0A500)",
                color: "#080C14", fontSize: "0.58rem", fontWeight: 800,
                letterSpacing: "0.1em", textTransform: "uppercase",
                padding: "0.15rem 0.5rem", borderRadius: "2px", marginLeft: "auto", flexShrink: 0,
              }}>Confidential</span>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
