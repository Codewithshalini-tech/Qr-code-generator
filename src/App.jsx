import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FaBolt, FaDownload, FaPalette, FaMobileAlt, FaArrowUp } from "react-icons/fa";

export default function App() {
  const [text, setText] = useState("https://example.com");
  const [size, setSize] = useState(220);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fgColor, setFgColor] = useState("#000000");
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      html, body, #root {
        width: 100vw !important;
        min-height: 100vh !important;
        margin: 0 !important;
        padding: 0 !important;
        max-width: 100% !important;
        overflow-x: hidden !important;
        background: linear-gradient(135deg,#667eea,#764ba2);
        font-family: 'Segoe UI', sans-serif;
        scroll-behavior: smooth;
      }
      a { text-decoration: none; transition: all 0.3s ease; }
      a:hover { opacity: 0.8; }
      button { transition: all 0.3s ease; }
      button:hover { opacity: 0.9; transform: translateY(-2px); }
      .fadeIn { opacity: 0; transform: translateY(20px); animation: fadeInAnim 0.8s forwards; }
      @keyframes fadeInAnim { to { opacity: 1; transform: translateY(0); } }
      .featureBox:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.15); }
      .testimonial:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
    `;
    document.head.appendChild(style);

    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const downloadQR = () => {
    const canvas = document.getElementById("qr-code");
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "qr-code.png";
    link.click();
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div style={{ width: "100vw", minHeight: "100vh" }}>
      {/* HEADER */}
      <header style={styles.header}>
        <h2 style={styles.logo}>QRify</h2>
        <nav style={styles.navRight}>
          <a href="#hero" style={styles.navLink}>Home</a>
          <a href="#features" style={styles.navLink}>Features</a>
          <a href="#why" style={styles.navLink}>Why Us</a>
          <a href="#faq" style={styles.navLink}>FAQ</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="hero" style={styles.hero}>
        <div style={styles.heroContent} className="fadeIn">
          <h1 style={styles.heroTitle}>Create QR Codes Instantly</h1>
          <p style={styles.heroText}>
            Generate QR Codes for URLs, Payments, WiFi, Business Cards & More
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            alt="QR Illustration"
            style={{ width: 200, marginTop: 30 }}
          />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={styles.section}>
        <h2 style={styles.sectionTitle} className="fadeIn">Features</h2>
        <div style={styles.grid}>
          <div className="featureBox fadeIn" style={styles.featureBox}><FaBolt size={35} /><p>Instant QR Generation</p></div>
          <div className="featureBox fadeIn" style={styles.featureBox}><FaDownload size={35} /><p>Download as Image</p></div>
          <div className="featureBox fadeIn" style={styles.featureBox}><FaPalette size={35} /><p>Custom Colors</p></div>
          <div className="featureBox fadeIn" style={styles.featureBox}><FaMobileAlt size={35} /><p>Mobile Friendly</p></div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section style={styles.ctaSection} className="fadeIn">
        <h2>Start Generating QR Codes Today — Free & Easy!</h2>
        <a href="#generator" style={styles.ctaButton}>Generate Now</a>
      </section>

      {/* QR GENERATOR */}
      <section id="generator" style={styles.sectionDark}>
        <div style={styles.card} className="fadeIn">
          <h2>Generate Your QR Code</h2>
          <input
            style={styles.input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter URL or text"
          />
          <div style={styles.controls}>
            <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
              <option value={150}>Small</option>
              <option value={220}>Medium</option>
              <option value={300}>Large</option>
            </select>
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
            <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} />
          </div>
          <div style={styles.qrBox}>
            <QRCodeCanvas
              id="qr-code"
              value={text || " "}
              size={size}
              bgColor={bgColor}
              fgColor={fgColor}
            />
          </div>
          <button style={styles.downloadBtn} onClick={downloadQR}>Download QR</button>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" style={styles.section}>
        <h2 style={styles.sectionTitle} className="fadeIn">Why Choose QRify?</h2>
        <p className="fadeIn">Fast, Secure, Free and No Login Required. Perfect for students & businesses.</p>
      </section>

      {/* TESTIMONIALS */}
      <section style={styles.sectionDark}>
        <h2 style={styles.sectionTitle} className="fadeIn">What Users Say</h2>
        <div style={styles.testimonialGrid}>
          <div className="testimonial fadeIn" style={styles.testimonial}><p>"Super fast and easy to use!"</p><b>- Alice</b></div>
          <div className="testimonial fadeIn" style={styles.testimonial}><p>"I love the custom color option."</p><b>- Bob</b></div>
          <div className="testimonial fadeIn" style={styles.testimonial}><p>"Works perfectly on my phone."</p><b>- Charlie</b></div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={styles.section}>
        <h2 style={styles.sectionTitle} className="fadeIn">Frequently Asked Questions</h2>
        <p className="fadeIn"><b>Q:</b> Is it free? <br /><b>A:</b> Yes 100% free.</p>
        <p className="fadeIn"><b>Q:</b> Is my data saved? <br /><b>A:</b> No, everything stays on your device.</p>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer} className="fadeIn">
        <p>© 2025 QRify. All Rights Reserved</p>
        <div style={{ marginTop: 10 }}>
          <a href="#" style={styles.social}>Facebook</a> | 
          <a href="#" style={styles.social}> Twitter</a> | 
          <a href="#" style={styles.social}> Instagram</a>
        </div>
      </footer>

      {/* BACK TO TOP */}
      {showTopBtn && (
        <button style={styles.backTopBtn} onClick={scrollTop}><FaArrowUp /></button>
      )}
    </div>
  );
}

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 40px", background: "rgba(0,0,0,0.25)", backdropFilter: "blur(10px)", position: "fixed", top: 0, width: "100%", zIndex: 100, color: "#fff", transition: "0.3s" },
  logo: { fontSize: 26, fontWeight: 700 },
  navRight: { marginLeft: "auto", display: "flex", gap: 25 },
  navLink: { color: "#fff", textDecoration: "none", fontSize: 16, fontWeight: 500 },
  hero: { minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", paddingTop: 80, flexDirection: "column", textAlign: "center" },
  heroContent: { maxWidth: 600 },
  heroTitle: { fontSize: 44, fontWeight: 700 },
  heroText: { fontSize: 18, marginTop: 15, lineHeight: 1.6 },
  section: { padding: "80px 20px", textAlign: "center", color: "#fff" },
  sectionDark: { padding: "80px 20px", textAlign: "center", background: "rgba(0,0,0,0.15)", color: "#fff" },
  sectionTitle: { fontSize: 30, marginBottom: 30, fontWeight: 700 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 25 },
  featureBox: { background: "#fff", color: "#000", padding: 25, borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, boxShadow: "0 10px 25px rgba(0,0,0,0.12)", cursor: "pointer" },
  ctaSection: { background: "linear-gradient(135deg,#6c63ff,#8e78ff)", padding: 60, textAlign: "center", color: "#fff", borderRadius: 14, margin: "40px 20px", boxShadow: "0 10px 25px rgba(0,0,0,0.12)" },
  ctaButton: { padding: "14px 32px", background: "#fff", color: "#6c63ff", borderRadius: 10, fontWeight: "bold", textDecoration: "none", marginTop: 25, display: "inline-block", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" },
  card: { maxWidth: 420, margin: "auto", background: "#fff", padding: 35, borderRadius: 20, color: "#000", boxShadow: "0 15px 35px rgba(0,0,0,0.18)" },
  input: { width: "100%", padding: 14, marginBottom: 18, borderRadius: 8, border: "1px solid #ccc", fontSize: 16 },
  controls: { display: "flex", gap: 14, marginBottom: 20, justifyContent: "center" },
  qrBox: { margin: 25 },
  downloadBtn: { padding: "14px 28px", borderRadius: 10, background: "#6c63ff", color: "#fff", border: "none", cursor: "pointer", fontWeight: 600 },
  testimonialGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 25, marginTop: 35 },
  testimonial: { background: "#fff", color: "#000", padding: 22, borderRadius: 14, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" },
  footer: { padding: 35, textAlign: "center", color: "#fff", fontSize: 14 },
  social: { color: "#fff", textDecoration: "none", margin: "0 6px" },
  backTopBtn: { position: "fixed", bottom: 25, right: 25, padding: 14, borderRadius: "50%", background: "#6c63ff", color: "#fff", border: "none", cursor: "pointer", boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }
};
