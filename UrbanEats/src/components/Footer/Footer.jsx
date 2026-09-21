import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer style={{
      background: "#000000",
      color: "rgba(255,255,255,0.6)",
      padding: "52px 24px 28px",
      marginTop: "auto"
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top grid */}
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <img src={assets.logo} alt="UrbanEats" style={{ height: "48px", width: "48px", objectFit: "contain" }} />
              <span style={{ color: "white", fontSize: "22px", fontWeight: "800", letterSpacing: "-0.5px" }}>UrbanEats</span>
            </div>
            <p style={{ fontSize: "14px", lineHeight: "1.7", maxWidth: "260px" }}>
              Delivering happiness to your doorstep. Fresh food from the best restaurants, right to you.
            </p>

            {/* Social icons — LinkedIn + Instagram only */}
            <div style={{ display: "flex", gap: "12px", marginTop: "22px" }}>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/prawin-jayakhar/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...socialIconStyle, cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(10,102,194,0.4)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/prawin-jayakhar/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...socialIconStyle, cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                aria-label="GitHub"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="footer-col-title">Navigate</h4>
            {[
              { label: "Home", path: "/" },
              { label: "Explore Food", path: "/explore" },
              { label: "My Orders", path: "/myorders" },
              { label: "Cart", path: "/cart" },
            ].map(item => (
              <Link key={item.label} to={item.path} style={footerLinkStyle}
                onMouseEnter={e => e.currentTarget.style.color = "var(--primary)"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}
              >{item.label}</Link>
            ))}
          </div>

          {/* Support */}
          <div>
            <h4 className="footer-col-title">Support</h4>
            <Link to="/contact" style={footerLinkStyle}
              onMouseEnter={e => e.currentTarget.style.color = "var(--primary)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}
            >Contact Us</Link>
            <Link to="/privacy-policy" style={footerLinkStyle}
              onMouseEnter={e => e.currentTarget.style.color = "var(--primary)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}
            >Privacy Policy</Link>
            <Link to="/terms" style={footerLinkStyle}
              onMouseEnter={e => e.currentTarget.style.color = "var(--primary)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}
            >Terms & Conditions</Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p style={{ fontSize: "13px" }}>© {new Date().getFullYear()} UrbanEats. All rights reserved.</p>
          <p style={{ fontSize: "13px" }}>
            Designed with ❤️ by{" "}
            <a
              href="https://www.linkedin.com/in/prawin-jayakhar/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--primary)", fontWeight: "700", textDecoration: "none" }}
            >
              Prawin
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

const socialIconStyle = {
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  background: "rgba(255,255,255,0.08)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  transition: "background 0.2s",
  flexShrink: 0,
};

const footerLinkStyle = {
  display: "block",
  color: "rgba(255,255,255,0.55)",
  fontSize: "14px",
  marginBottom: "11px",
  textDecoration: "none",
  transition: "color 0.2s",
};

export default Footer;
