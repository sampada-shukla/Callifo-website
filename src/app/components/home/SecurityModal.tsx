import { X } from "lucide-react";

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SecurityModal({ isOpen, onClose }: SecurityModalProps) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 99999,
        background: "rgba(8, 20, 45, 0.5)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        fontFamily: "'Inter', sans-serif",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "680px",
          maxHeight: "85vh",
          borderRadius: "18px",
          overflow: "hidden",
          background: "#ffffff",
          boxShadow: "0 24px 64px rgba(0, 20, 60, 0.2), 0 4px 16px rgba(0, 20, 60, 0.1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ── Sticky Header ── */}
        <div
          style={{
            padding: "20px 28px 18px",
            borderBottom: "1px solid #f0f4f8",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexShrink: 0,
            background: "linear-gradient(135deg, #0f3460 0%, #1a5276 60%, #1f6fa8 100%)",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.2px" }}>
              Security
            </h2>
            <p style={{ margin: "3px 0 0", fontSize: "11.5px", color: "rgba(186,220,255,0.85)" }}>
              Last updated: December 11, 2025
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "none",
              borderRadius: "8px",
              width: "30px", height: "30px",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              color: "rgba(255,255,255,0.85)",
              flexShrink: 0,
              marginLeft: "12px",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.22)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
          >
            <X size={15} />
          </button>
        </div>

        {/* ── Scrollable Content ── */}
        <div
          style={{
            overflowY: "auto",
            padding: "24px 28px 28px",
            flex: 1,
            color: "#374151",
            fontSize: "13.5px",
            lineHeight: "1.7",
          }}
        >
          {/* Intro */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Our Commitment to Security</h3>
            <p style={para}>
              At Callifo, security is not just a feature—it's our foundation. We understand that you trust us with your most valuable business communications, and we take that responsibility seriously. We employ industry-leading security practices to protect your data and ensure the integrity of our platform.
            </p>
            <p style={para}>
              This document outlines our comprehensive approach to security, including the technical, physical, and administrative measures we implement to safeguard your information.
            </p>
          </section>

          {/* Security Framework */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Security Framework</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "8px" }}>
              {[
                { title: "Data Encryption", desc: "All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption standards." },
                { title: "Compliance", desc: "We maintain SOC 2 Type II, GDPR, HIPAA, and ISO 27001 compliance certifications." },
                { title: "Monitoring", desc: "24/7 security monitoring and automated threat detection systems protect against intrusions." },
                { title: "Infrastructure", desc: "Enterprise-grade infrastructure hosted on AWS with redundancy and disaster recovery." },
              ].map((item) => (
                <div key={item.title} style={cookieCard}>
                  <h4 style={cardTitle}>{item.title}</h4>
                  <p style={{ margin: 0, fontSize: "12.5px", color: "#4b5563" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Data Protection */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Data Protection Measures</h3>
            <h4 style={subTitle}>Encryption</h4>
            <p style={para}>We implement multiple layers of encryption to protect your data:</p>
            <ul style={list}>
              <li style={listItem}><strong>In Transit:</strong> TLS 1.3 encryption for all data transmitted between your browser and our servers</li>
              <li style={listItem}><strong>At Rest:</strong> AES-256 encryption for all stored data including databases and backups</li>
              <li style={listItem}><strong>Application Level:</strong> Additional encryption for sensitive fields like passwords and API keys</li>
              <li style={listItem}><strong>Call Recordings:</strong> End-to-end encryption for all call recordings and transcripts</li>
            </ul>
            <h4 style={subTitle}>Access Controls</h4>
            <p style={para}>We implement strict access controls to ensure only authorized personnel can access your data:</p>
            <ul style={list}>
              <li style={listItem}>Multi-factor authentication (MFA) required for all employee accounts</li>
              <li style={listItem}>Role-based access control (RBAC) limiting data access by job function</li>
              <li style={listItem}>Just-in-time access provisioning for temporary elevated permissions</li>
              <li style={listItem}>Regular access reviews and automatic deprovisioning</li>
              <li style={listItem}>Comprehensive audit logs of all data access</li>
            </ul>
          </section>

          {/* Infrastructure Security */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Infrastructure Security</h3>
            <h4 style={subTitle}>Network Security</h4>
            <ul style={list}>
              <li style={listItem}>Web Application Firewall (WAF) protecting against common attacks</li>
              <li style={listItem}>DDoS protection and mitigation</li>
              <li style={listItem}>Intrusion Detection and Prevention Systems (IDS/IPS)</li>
              <li style={listItem}>Network segmentation and isolation</li>
              <li style={listItem}>Regular penetration testing and vulnerability assessments</li>
            </ul>
            <h4 style={subTitle}>Application Security</h4>
            <ul style={list}>
              <li style={listItem}>Secure software development lifecycle (SSDLC)</li>
              <li style={listItem}>Regular security code reviews</li>
              <li style={listItem}>Automated security scanning in CI/CD pipeline</li>
              <li style={listItem}>Third-party security audits</li>
              <li style={listItem}>Bug bounty program</li>
            </ul>
          </section>

          {/* Compliance */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Compliance & Certifications</h3>
            <p style={para}>Callifo maintains the following compliance certifications:</p>
            {[
              { title: "SOC 2 Type II", desc: "Independent audit of our security, availability, and confidentiality controls performed annually." },
              { title: "GDPR Compliance", desc: "Full compliance with EU General Data Protection Regulation including data processing agreements and privacy by design." },
              { title: "HIPAA Compliance", desc: "Business Associate Agreements (BAA) available for healthcare customers handling protected health information." },
              { title: "ISO 27001", desc: "International standard for information security management systems certification." },
            ].map((item) => (
              <div key={item.title} style={cookieCard}>
                <h4 style={cardTitle}>{item.title}</h4>
                <p style={{ margin: 0, fontSize: "12.5px", color: "#4b5563" }}>{item.desc}</p>
              </div>
            ))}
          </section>

          {/* Incident Response */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Incident Response</h3>
            <p style={para}>We maintain a comprehensive incident response plan to quickly address any security events:</p>
            <ul style={list}>
              <li style={listItem}>24/7 security operations center (SOC)</li>
              <li style={listItem}>Automated incident detection and alerting</li>
              <li style={listItem}>Defined escalation procedures</li>
              <li style={listItem}>Regular incident response drills and tabletop exercises</li>
              <li style={listItem}>Customer notification within 72 hours of confirmed breach</li>
              <li style={listItem}>Post-incident analysis and remediation</li>
            </ul>
          </section>

          {/* Backup & Recovery */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Data Backup & Disaster Recovery</h3>
            <p style={para}>We ensure business continuity and data resilience through:</p>
            <ul style={list}>
              <li style={listItem}>Automated daily backups with 30-day retention</li>
              <li style={listItem}>Geographically distributed backup storage</li>
              <li style={listItem}>Regular backup restoration testing</li>
              <li style={listItem}>99.9% uptime SLA</li>
              <li style={listItem}>Multi-region redundancy</li>
              <li style={listItem}>Disaster recovery plan with RTO &lt; 4 hours</li>
            </ul>
          </section>

          {/* Employee Security */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Employee Security</h3>
            <p style={para}>Our team members are our first line of defense:</p>
            <ul style={list}>
              <li style={listItem}>Background checks for all employees</li>
              <li style={listItem}>Security awareness training upon hire and quarterly thereafter</li>
              <li style={listItem}>Mandatory security policies and procedures</li>
              <li style={listItem}>Signed confidentiality agreements</li>
              <li style={listItem}>Regular phishing simulations</li>
            </ul>
          </section>

          {/* Your Responsibilities */}
          <section style={{ marginBottom: "20px" }}>
            <h3 style={sectionTitle}>Your Security Responsibilities</h3>
            <p style={para}>Security is a shared responsibility. Here's how you can help:</p>
            <ul style={list}>
              <li style={listItem}>Use strong, unique passwords for your Callifo account</li>
              <li style={listItem}>Enable multi-factor authentication in your account settings</li>
              <li style={listItem}>Never share your credentials with anyone</li>
              <li style={listItem}>Report suspicious activity to security@Callifo.com immediately</li>
              <li style={listItem}>Keep your software updated including browsers and operating systems</li>
              <li style={listItem}>Be cautious of phishing attempts claiming to be from Callifo</li>
            </ul>
          </section>

          {/* Security Contact */}
          <section style={{ marginBottom: "4px" }}>
            <h3 style={sectionTitle}>Security Contact</h3>
            <p style={para}>We welcome security researchers and users to report potential vulnerabilities:</p>
            <div
              style={{
                background: "#f8fafc",
                border: "1px solid #e8edf2",
                borderRadius: "12px",
                padding: "16px 20px",
                marginTop: "10px",
                fontSize: "13px",
                color: "#374151",
                lineHeight: "2",
              }}
            >
              <div><span style={{ fontWeight: 600, color: "#1a5276" }}>Security Email:</span> info@averlonworld.com</div>
              <div><span style={{ fontWeight: 600, color: "#1a5276" }}>Bug Bounty Program:</span> info@averlonworld.com</div>
              <div><span style={{ fontWeight: 600, color: "#1a5276" }}>PGP Key:</span> Available upon request</div>
              <div style={{ marginTop: "8px", fontSize: "12px", color: "#6b7280" }}>
                Please allow up to 48 hours for initial response to security reports.
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// ── Style constants ──
const sectionTitle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#0f3460",
  margin: "0 0 8px 0",
  paddingBottom: "6px",
  borderBottom: "1.5px solid #e8f0fe",
};

const subTitle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 600,
  color: "#374151",
  margin: "12px 0 6px 0",
};

const para: React.CSSProperties = {
  margin: "0 0 8px 0",
  color: "#4b5563",
};

const list: React.CSSProperties = {
  margin: "4px 0 8px 0",
  paddingLeft: "20px",
  color: "#4b5563",
};

const listItem: React.CSSProperties = {
  marginBottom: "4px",
};

const cookieCard: React.CSSProperties = {
  background: "#f8fafc",
  border: "1px solid #e8edf2",
  borderLeft: "3px solid #1a5276",
  borderRadius: "10px",
  padding: "12px 16px",
  marginBottom: "10px",
};

const cardTitle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 600,
  color: "#1a5276",
  margin: "0 0 6px 0",
};
