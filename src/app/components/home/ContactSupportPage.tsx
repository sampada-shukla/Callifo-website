import React, { useState } from 'react';
import { createCustomerSupport } from "../../../../api/customerSupport";
import { ArrowLeft, ArrowRight } from "lucide-react";
import emailjs from '@emailjs/browser';

// ── EmailJS Config ──────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID   = 'callifo_service';
const EMAILJS_USER_TPL     = 'template_70yapei';   // sent to the user
const EMAILJS_ADMIN_TPL    = 'template_offtgqg';   // sent to admin / company
const EMAILJS_PUBLIC_KEY   = 'WOIajM7f7l95R-BmW';
// ────────────────────────────────────────────────────────────────────────────

emailjs.init('WOIajM7f7l95R-BmW');

interface ContactSupportPageProps {
  onBack: () => void;
}

export function ContactSupportPage({ onBack }: ContactSupportPageProps) {
  const isLoggedIn = Boolean(localStorage.getItem("user"));
  const user = isLoggedIn ? JSON.parse(localStorage.getItem("user")!) : null;

  const [formData, setFormData] = useState({
    name:    user?.name  || '',
    email:   user?.email || '',
    phone:   '',
    company: '',
    subject: '',
    message: '',
    type:    'support',
  });

  const [loading,  setLoading]  = useState(false);
  const [focused,  setFocused]  = useState<string | null>(null);

  // ── helpers ────────────────────────────────────────────────────────────────
  const mapInquiryType = (type: string) => {
    const map: Record<string, string> = {
      support: 'TECHNICAL_SUPPORT',
      sales:   'SALES_INQUIRY',
      billing: 'BILLING_QUESTION',
      demo:    'DEMO_REQUEST',
      feature: 'FEATURE_REQUEST',
      bug:     'BUG_REPORT',
      custom:  'ENTERPRISE_CUSTOM_PLAN',
    };
    return map[type] ?? 'OTHER';
  };

  const inquiryLabel = (type: string) => {
    const labels: Record<string, string> = {
      support: 'Technical Support',
      sales:   'Sales Inquiry',
      billing: 'Billing Question',
      demo:    'Demo Request',
      feature: 'Feature Request',
      bug:     'Bug Report',
      custom:  'Enterprise Custom Plan',
      other:   'Other',
    };
    return labels[type] ?? type;
  };

  // ── submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert('Please log in to submit a support request.');
      onBack();
      return;
    }

    setLoading(true);

    // Shared template variables (add / rename to match your EmailJS templates)
    const templateVars = {
      from_name:    formData.name,
      from_email:   formData.email,
      email: formData.email,
      phone:        formData.phone   || 'N/A',
      company:      formData.company || 'N/A',
      inquiry_type: inquiryLabel(formData.type),
      subject:      formData.subject,
      message:      formData.message,
      reply_to:     formData.email,
    };

    try {
      // 1️⃣  Send user confirmation email
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_USER_TPL,
        templateVars,
        EMAILJS_PUBLIC_KEY,
      );

      // 2️⃣  Send admin / company notification email
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_ADMIN_TPL,
        templateVars,
        EMAILJS_PUBLIC_KEY,
      );

      // 3️⃣  Persist to your own backend
      await createCustomerSupport({
        fullName:     formData.name,
        email:        formData.email,
        phoneNumber:  formData.phone,
        companyName:  formData.company,
        inquiryType:  mapInquiryType(formData.type),
        subject:      formData.subject,
        message:      formData.message,
        source:       'CALLIFO',
      });

      alert('Thank you! A confirmation has been sent to your email. Our support team will follow up within 24 hours.');
      setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '', type: 'support' });
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit your request. Please try again or email us directly at info@averlonworld.com');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ── contact cards data ─────────────────────────────────────────────────────
  const contactCards = [
    {
      emoji: '💬',
      title: 'Customer Support',
      items: [
        { icon: '✉️', label: 'Email', value: 'info@averlonworld.com', href: 'mailto:info@averlonworld.com' },
        { icon: '📞', label: 'Phone', value: '+91 98924 40788',        href: 'tel:+919892440788' },
        { icon: '🕐', label: 'Hours', value: '24/7 Support Available', href: null },
      ],
      accent: '#0ea5e9',
      bg:     'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      border: '#bae6fd',
    },
    {
      emoji: '🎧',
      title: 'Sales Inquiries',
      items: [
        { icon: '✉️', label: 'Email', value: 'info@averlonworld.com', href: 'mailto:info@averlonworld.com' },
        { icon: '📞', label: 'Phone', value: '+91 98924 40788',        href: 'tel:+919892440788' },
        { icon: '🕐', label: 'Hours', value: 'Mon–Fri: 9AM–6PM IST',  href: null },
      ],
      accent: '#8b5cf6',
      bg:     'linear-gradient(135deg, #faf5ff 0%, #ede9fe 100%)',
      border: '#ddd6fe',
    },
    {
      emoji: '📍',
      title: 'Office Location',
      address: '5th Floor, Lodha Supremus - II, Phase II, Unit No. A.533, Road No. 22, Wagle Industrial Estate, Thane West, Maharashtra 400604',
      accent: '#10b981',
      bg:     'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      border: '#bbf7d0',
    },
  ];

  // ── render ─────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        .cs-page {
          min-height: 100vh;
          background: #f8faff;
          font-family: 'Inter', sans-serif;
        }

        /* ── Hero ── */
        .cs-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #0f3460 0%, #1a5276 55%, #1f8fce 100%);
          padding: 52px 0 56px;
        }
        .cs-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0);
          background-size: 32px 32px;
        }
        .cs-hero-blob1 {
          position: absolute;
          width: 500px; height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(14,165,233,0.25) 0%, transparent 70%);
          top: -200px; right: -100px;
          pointer-events: none;
        }
        .cs-hero-blob2 {
          position: absolute;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%);
          bottom: -100px; left: 10%;
          pointer-events: none;
        }
        .cs-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          position: relative;
          z-index: 1;
        }
        .cs-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          color: rgba(255,255,255,0.9) !important;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          margin-bottom: 28px;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
          backdrop-filter: blur(8px);
        }
        button.cs-back-btn,
        button.cs-back-btn:hover,
        button.cs-back-btn:focus {
          color: rgba(255,255,255,0.9) !important;
          background: transparent !important;
          border: none !important;
        }
        .cs-back-btn:hover { background: rgba(255,255,255,0.18); transform: translateX(-2px); }
        .cs-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(14,165,233,0.2);
          border: 1px solid rgba(14,165,233,0.4);
          color: #7dd3fc;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 16px; margin-left: 12px;
          letter-spacing: 0.03em;
        }
        .cs-hero-title {
          font-family: 'Inter', sans-serif;
          font-size: 42px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 12px;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }
        .cs-hero-title span {
          background: linear-gradient(90deg, #38bdf8, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .cs-hero-sub {
          font-size: 15px;
          color: rgba(255,255,255,0.65);
          margin: 0;
          max-width: 480px;
          line-height: 1.6;
        }
        .cs-hero-stats { display: flex; gap: 32px; margin-top: 32px; flex-wrap: wrap; }
        .cs-stat { display: flex; flex-direction: column; gap: 2px; }
        .cs-stat-val { font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 800; color: #ffffff; }
        .cs-stat-label { font-size: 11.5px; color: rgba(255,255,255,0.5); font-weight: 500; letter-spacing: 0.02em; }
        .cs-stat-divider { width: 1px; background: rgba(255,255,255,0.15); align-self: stretch; }

        /* ── Body ── */
        .cs-body { max-width: 1200px; margin: 0 auto; padding: 48px 32px 80px; }
        .cs-grid {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 28px;
          align-items: start;
        }
        @media (max-width: 960px) {
          .cs-grid { grid-template-columns: 1fr; }
          .cs-hero-title { font-size: 30px; }
        }

        /* ── Contact Cards ── */
        .cs-sidebar { display: flex; flex-direction: column; gap: 16px; }
        .cs-contact-card {
          border-radius: 18px; padding: 22px;
          border: 1.5px solid transparent;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .cs-contact-card:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(0,0,0,0.07); }
        .cs-card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
        .cs-card-emoji {
          width: 42px; height: 42px; border-radius: 12px;
          background: rgba(255,255,255,0.7);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }
        .cs-card-title { font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700; color: #0f172a; margin: 0; }
        .cs-info-row { display: flex; align-items: flex-start; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(0,0,0,0.05); }
        .cs-info-row:last-child { border-bottom: none; }
        .cs-info-icon { font-size: 14px; margin-top: 2px; flex-shrink: 0; }
        .cs-info-label { font-size: 10.5px; font-weight: 600; color: #94a3b8; letter-spacing: 0.05em; text-transform: uppercase; margin: 0 0 2px; }
        .cs-info-val { font-size: 13px; color: #334155; font-weight: 500; text-decoration: none; display: block; transition: color 0.15s; }
        a.cs-info-val:hover { color: #0ea5e9; }
        .cs-address-text { font-size: 13px; color: #475569; line-height: 1.7; margin: 0; }

        /* ── Form Card ── */
        .cs-form-card {
          background: #ffffff; border-radius: 24px; padding: 36px;
          border: 1.5px solid #e8edf5;
          box-shadow: 0 4px 24px rgba(15,52,96,0.06), 0 1px 4px rgba(0,0,0,0.03);
        }
        .cs-form-header { margin-bottom: 28px; padding-bottom: 20px; border-bottom: 1.5px solid #f1f5f9; }
        .cs-form-title { font-family: 'Inter', sans-serif; font-size: 22px; font-weight: 800; color: #0f172a; margin: 0 0 6px; letter-spacing: -0.01em; }
        .cs-form-desc { font-size: 13.5px; color: #64748b; margin: 0; line-height: 1.5; }
        .cs-form { display: flex; flex-direction: column; gap: 18px; }
        .cs-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 600px) {
          .cs-row { grid-template-columns: 1fr; }
          .cs-form-card { padding: 22px; }
        }
        .cs-field { display: flex; flex-direction: column; gap: 6px; }
        .cs-label { font-size: 12px; font-weight: 600; color: #475569; letter-spacing: 0.02em; text-transform: uppercase; }
        .cs-label span { color: #0ea5e9; }
        .cs-input, .cs-select, .cs-textarea {
          width: 100%; padding: 7px 14px;
          border: 1.5px solid #e2e8f0; border-radius: 10px;
          font-size: 13.5px; font-family: 'Inter', sans-serif;
          color: #0f172a; background: #f8fafc;
          transition: all 0.2s; box-sizing: border-box; outline: none;
        }
        .cs-input::placeholder, .cs-textarea::placeholder { color: #cbd5e1; }
        .cs-input:focus, .cs-select:focus, .cs-textarea:focus {
          border-color: #0ea5e9; background: #ffffff;
          box-shadow: 0 0 0 3px rgba(14,165,233,0.1);
        }
        .cs-textarea { min-height: 130px; resize: vertical; line-height: 1.6; }
        .cs-select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 14px center;
          padding-right: 36px; cursor: pointer;
        }

        /* ── Buttons ── */
        .cs-btn-row { display: flex; gap: 12px; padding-top: 4px; justify-content: flex-end; }
        .cs-submit-btn {
          flex: 1; max-width: 180px; padding: 13px 24px;
          background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
          color: #ffffff; border: none; border-radius: 12px;
          font-size: 14px; font-weight: 700; font-family: 'Inter', sans-serif;
          cursor: pointer; transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(14,165,233,0.3);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .cs-submit-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(14,165,233,0.35); }
        .cs-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .cs-cancel-btn {
          padding: 13px 20px; background: #f1f5f9; color: #475569;
          border: none; border-radius: 12px;
          font-size: 14px; font-weight: 600; font-family: 'Inter', sans-serif;
          cursor: pointer; transition: all 0.2s;
        }
        .cs-cancel-btn:hover { background: #e2e8f0; color: #334155; }

        /* ── FAQ Strip ── */
        .cs-faq-strip {
          margin-top: 20px;
          background: linear-gradient(135deg, #fdf4ff 0%, #ede9fe 100%);
          border: 1.5px solid #ddd6fe; border-radius: 16px;
          padding: 20px 24px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap;
        }
        .cs-faq-left { display: flex; align-items: center; gap: 14px; }
        .cs-faq-icon {
          width: 40px; height: 40px; border-radius: 10px;
          background: rgba(139,92,246,0.12);
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; flex-shrink: 0;
        }
        .cs-faq-title { font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 700; color: #4c1d95; margin: 0 0 3px; }
        .cs-faq-desc { font-size: 12.5px; color: #6d28d9; opacity: 0.75; margin: 0; }
        .cs-faq-btn {
          padding: 9px 32px; background: #7c3aed; color: #ffffff;
          border: none; border-radius: 10px;
          font-size: 13px; font-weight: 600; font-family: 'Inter', sans-serif;
          cursor: pointer; transition: all 0.2s; white-space: nowrap;
          display: inline-flex; align-items: center;
        }
        .cs-faq-btn:hover { background: #6d28d9; transform: translateY(-1px); }

        @keyframes cs-spin { to { transform: rotate(360deg); } }
        .cs-spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff; border-radius: 50%;
          animation: cs-spin 0.7s linear infinite;
        }
      `}</style>

      <div className="cs-page">
        {/* ── Hero ── */}
        <div className="cs-hero">
          <div className="cs-hero-blob1" />
          <div className="cs-hero-blob2" />
          <div className="cs-hero-inner">
            <button onClick={onBack} className="cs-back-btn">
              <ArrowLeft size={14} /> Back to Home
            </button>
            <div className="cs-hero-badge">🛡️ &nbsp;SUPPORT CENTER</div>
            <h1 className="cs-hero-title">We're here to <span>help you</span></h1>
            <p className="cs-hero-sub">
              Reach our team anytime — whether it's a technical question, billing issue, or just getting started with Callifo.
            </p>
            <div className="cs-hero-stats">
              <div className="cs-stat">
                <span className="cs-stat-val">24/7</span>
                <span className="cs-stat-label">Support Available</span>
              </div>
              <div className="cs-stat-divider" />
              <div className="cs-stat">
                <span className="cs-stat-val">&lt; 24h</span>
                <span className="cs-stat-label">Response Time</span>
              </div>
              <div className="cs-stat-divider" />
              <div className="cs-stat">
                <span className="cs-stat-val">98%</span>
                <span className="cs-stat-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="cs-body">
          <div className="cs-grid">

            {/* Sidebar */}
            <div className="cs-sidebar">
              {contactCards.map((card, i) => (
                <div key={i} className="cs-contact-card" style={{ background: card.bg, borderColor: card.border }}>
                  <div className="cs-card-header">
                    <div className="cs-card-emoji">{card.emoji}</div>
                    <h3 className="cs-card-title" style={{ color: card.accent }}>{card.title}</h3>
                  </div>
                  {card.items ? card.items.map((item, j) => (
                    <div key={j} className="cs-info-row">
                      <span className="cs-info-icon">{item.icon}</span>
                      <div>
                        <p className="cs-info-label">{item.label}</p>
                        {item.href
                          ? <a href={item.href} className="cs-info-val">{item.value}</a>
                          : <span className="cs-info-val">{item.value}</span>
                        }
                      </div>
                    </div>
                  )) : (
                    <p className="cs-address-text">{card.address}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <div>
              <div className="cs-form-card">
                <div className="cs-form-header">
                  <h2 className="cs-form-title">Send us a Message</h2>
                  <p className="cs-form-desc">Fill out the form and our team will get back to you within 24 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="cs-form">
                  <div className="cs-row">
                    <div className="cs-field">
                      <label className="cs-label">Full Name <span>*</span></label>
                      <input name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleChange} required className="cs-input" onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} />
                    </div>
                    <div className="cs-field">
                      <label className="cs-label">Email Address <span>*</span></label>
                      <input name="email" type="email" placeholder="john@company.com" value={formData.email} onChange={handleChange} required className="cs-input" onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
                    </div>
                  </div>

                  <div className="cs-row">
                    <div className="cs-field">
                      <label className="cs-label">Phone Number</label>
                      <input name="phone" type="tel" placeholder="+91 98924 40788" value={formData.phone} onChange={handleChange} className="cs-input" />
                    </div>
                    <div className="cs-field">
                      <label className="cs-label">Company Name</label>
                      <input name="company" type="text" placeholder="Acme Corporation" value={formData.company} onChange={handleChange} className="cs-input" />
                    </div>
                  </div>

                  <div className="cs-row">
                    <div className="cs-field">
                      <label className="cs-label">Inquiry Type <span>*</span></label>
                      <select name="type" value={formData.type} onChange={handleChange} required className="cs-select">
                        <option value="support">Technical Support</option>
                        <option value="sales">Sales Inquiry</option>
                        <option value="billing">Billing Question</option>
                        <option value="demo">Demo Request</option>
                        <option value="feature">Feature Request</option>
                        <option value="bug">Bug Report</option>
                        <option value="custom">Enterprise Custom Plan</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="cs-field">
                      <label className="cs-label">Subject <span>*</span></label>
                      <input name="subject" type="text" placeholder="How can we help?" value={formData.subject} onChange={handleChange} required className="cs-input" />
                    </div>
                  </div>

                  <div className="cs-field">
                    <label className="cs-label">Message <span>*</span></label>
                    <textarea name="message" placeholder="Please describe your inquiry in detail..." value={formData.message} onChange={handleChange} required className="cs-textarea" />
                  </div>

                  <div className="cs-btn-row">
                    <button type="submit" className="cs-submit-btn" disabled={loading}>
                      {loading ? <><span className="cs-spinner" /> Sending...</> : <>Send Message</>}
                    </button>
                  </div>
                </form>
              </div>

              {/* FAQ strip */}
              <div className="cs-faq-strip">
                <div className="cs-faq-left">
                  <div className="cs-faq-icon">💡</div>
                  <div>
                    <p className="cs-faq-title">Looking for quick answers?</p>
                    <p className="cs-faq-desc">Browse our FAQ section for instant answers to common questions.</p>
                  </div>
                </div>
                <button
                  className="cs-faq-btn"
                  onClick={() => {
                    onBack();
                    setTimeout(() => {
                      const faqElement = document.getElementById('faqs');
                      if (faqElement) faqElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  }}
                >
                  Visit FAQ <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}