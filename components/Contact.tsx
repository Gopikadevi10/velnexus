import { useState, useRef, useEffect, FormEvent } from "react";
import { Mail, Phone, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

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

export default function Contact() {
  const { ref, visible } = useInView();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  return (
    <section
      id="contact"
      style={{
        padding: "8rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "400px",
          background:
            "radial-gradient(ellipse, rgba(240,165,0,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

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
            Get In Touch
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
            Let's Build Something{" "}
            <span style={{ color: "#F0A500" }}>Remarkable</span>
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
            Ready to elevate your brand or bring your engineering vision to
            life? We'd love to hear from you.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
          }}
          className="lg:grid-cols-2"
        >
          {/* Contact Info */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.8s ease 0.2s",
            }}
          >
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "2rem",
              }}
            >
              Contact Information
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
              <ContactInfoItem
                Icon={Mail}
                label="Email"
                value="velnus22@gmail.com"
                href="mailto:velnexus22@gmail.com"
              />
              <ContactInfoItem
                Icon={Phone}
                label="Phone"
                value="+1 (000) 000-0000"
                href="tel:+918220830905"
              />
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918220830905"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                background: "linear-gradient(135deg, #25D366, #128C7E)",
                color: "#ffffff",
                padding: "0.9rem 1.8rem",
                borderRadius: "3px",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transition: "all 0.25s ease",
                boxShadow: "0 8px 25px rgba(37,211,102,0.2)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 14px 35px rgba(37,211,102,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 25px rgba(37,211,102,0.2)";
              }}
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>

            {/* Decorative quote */}
            <div
              style={{
                marginTop: "3rem",
                padding: "2rem",
                background: "rgba(240,165,0,0.04)",
                border: "1px solid rgba(240,165,0,0.12)",
                borderLeft: "3px solid #F0A500",
                borderRadius: "0 4px 4px 0",
              }}
            >
              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "0.9rem",
                  lineHeight: 1.8,
                  fontStyle: "italic",
                  fontFamily: "'Playfair Display', serif",
                  margin: 0,
                }}
              >
                "Excellence is not a destination but a continuous journey. We
                bring that mindset to every client, every project, every day."
              </p>
              <p
                style={{
                  color: "#F0A500",
                  fontSize: "0.75rem",
                  marginTop: "1rem",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                  textTransform: "uppercase",
                }}
              >
                — VelNexus Design Solutions
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.8s ease 0.3s",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                backdropFilter: "blur(20px)",
                borderRadius: "6px",
                padding: "2.5rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: "2rem",
                }}
              >
                Send a Message
              </h3>

              <form
  action="https://formsubmit.co/velnexus22@gmail.com"
  method="POST"
>
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_subject" value="New Website Inquiry" />
  <input type="hidden" name="_template" value="table" />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                    marginBottom: "1rem",
                  }}
                  className="sm:grid-cols-2 grid-cols-1"
                >
                  <FormField
                    label="Full Name"
                    name="name"
                    type="text"
                    placeholder="Vikram"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="vikram@gmail.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <FormField
                    label="Subject"
                    name="subject"
                    type="text"
                    placeholder="Project Inquiry"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={{ marginBottom: "1.8rem" }}>
                  <label
                    style={{
                      display: "block",
                      color: "rgba(255,255,255,0.6)",
                      fontSize: "0.78rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "3px",
                      padding: "0.85rem 1rem",
                      color: "#ffffff",
                      fontSize: "0.9rem",
                      fontFamily: "'Inter', sans-serif",
                      resize: "vertical",
                      outline: "none",
                      transition: "border-color 0.2s",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "rgba(240,165,0,0.5)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                    }
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    width: "100%",
                    background: submitting
                      ? "rgba(240,165,0,0.5)"
                      : "linear-gradient(135deg, #F0A500, #FFCC44)",
                    color: "#0A0A0A",
                    border: "none",
                    padding: "1rem",
                    borderRadius: "3px",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    cursor: submitting ? "not-allowed" : "pointer",
                    fontFamily: "'Inter', sans-serif",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!submitting) {
                      (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 10px 30px rgba(240,165,0,0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                  }}
                >
                  {submitting ? (
                    <>
                      <span
                        style={{
                          width: "16px",
                          height: "16px",
                          border: "2px solid rgba(0,0,0,0.3)",
                          borderTopColor: "#0A0A0A",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                          display: "inline-block",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({
  Icon,
  label,
  value,
  href,
}: {
  Icon: React.ElementType;
  label: string;
  value: string;
  href: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1.2rem 1.5rem",
        background: hovered ? "rgba(240,165,0,0.06)" : "rgba(255,255,255,0.02)",
        border: hovered ? "1px solid rgba(240,165,0,0.25)" : "1px solid rgba(255,255,255,0.06)",
        borderRadius: "4px",
        textDecoration: "none",
        transition: "all 0.25s ease",
        transform: hovered ? "translateX(4px)" : "translateX(0)",
      }}
    >
      <div
        style={{
          width: "44px",
          height: "44px",
          background: "rgba(240,165,0,0.08)",
          border: "1px solid rgba(240,165,0,0.2)",
          borderRadius: "4px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={18} color="#F0A500" strokeWidth={1.5} />
      </div>
      <div>
        <div
          style={{
            color: "rgba(255,255,255,0.35)",
            fontSize: "0.7rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "0.15rem",
          }}
        >
          {label}
        </div>
        <div style={{ color: "#ffffff", fontSize: "0.9rem", fontWeight: 500 }}>
          {value}
        </div>
      </div>
    </a>
  );
}

function FormField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label
        style={{
          display: "block",
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.78rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontWeight: 500,
          marginBottom: "0.5rem",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "3px",
          padding: "0.85rem 1rem",
          color: "#ffffff",
          fontSize: "0.9rem",
          fontFamily: "'Inter', sans-serif",
          outline: "none",
          transition: "border-color 0.2s",
          boxSizing: "border-box",
        }}
        onFocus={(e) => (e.target.style.borderColor = "rgba(240,165,0,0.5)")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
      />
    </div>
  );
}
