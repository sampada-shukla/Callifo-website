import { useState, useEffect } from 'react';
import { X, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import { syncCustomer, checkCustomerExists, loginCustomer } from "../../../../api/customerSync";
import { toast } from 'sonner';
import { useNavigate } from 'react-router';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
  onNavigateToPricing?: () => void;
}

export function LoginModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onNavigateToPricing,
}: LoginModalProps) {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setEmail('');
        setPassword('');
        setName('');
      }, 200);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const checkActiveLicense = async (email: string): Promise<boolean> => {
    try {
      const response = await fetch(
        `https://lisence-system.onrender.com/api/external/actve-license/${email}?productId=6958ee26be14694144dfb879`,
        { headers: { "x-api-key": "my-secret-key-123" } }
      );
      if (response.ok) {
        const data = await response.json();
        return data.activeLicense && data.activeLicense.status === 'active';
      }
      return false;
    } catch (error) {
      console.error("Error checking active license:", error);
      return false;
    }
  };

  const handlePostLoginActions = async (email: string, userName: string) => {
    window.dispatchEvent(new Event('userLoggedIn'));
    window.dispatchEvent(new Event('userLoginStatusChanged'));

    onLoginSuccess?.();
    onClose();

    // ✅ Check if user clicked a pricing plan before logging in
    const pending = sessionStorage.getItem("pendingPlan");
    if (pending) {
      const { planId, cycle, isFree } = JSON.parse(pending);
      sessionStorage.removeItem("pendingPlan");
      if (!isFree) {
        setTimeout(() => navigate(`/checkout?plan=${planId}&cycle=${cycle}`), 100);
        return;
      }
    }

    // ✅ Default post-login behaviour (unchanged)
    const hasActiveLicense = await checkActiveLicense(email);
    setTimeout(() => {
      if (hasActiveLicense) {
        window.open("https://admin-callifo.onrender.com", "_blank");
      } else {
        onNavigateToPricing?.();
      }
    }, 100);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      toast.warning("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      if (isSignUp) {
        try {
          const response = await syncCustomer({ name, email, source: "callifo", password });
          const user = { name: name || email.split("@")[0], email, source: "callifo", customerId: response.customerId };
          localStorage.setItem("user", JSON.stringify(user));
          toast.success("Account created successfully! 🎉");
          setIsSubmitting(false);
          await handlePostLoginActions(email, user.name);
          return;
        } catch (signupError: any) {
          setIsSubmitting(false);
          toast.error(signupError.response?.data?.message || signupError.message || "Failed to create account.");
          return;
        }
      }

      try {
        const exists = await checkCustomerExists(email);
        if (!exists) {
          setIsSubmitting(false);
          toast.error("Account not found. Please create an account.");
          setIsSignUp(true);
          return;
        }
        const loginResponse = await loginCustomer({ email, password });
        if (loginResponse.success && loginResponse.customer) {
          const user = {
            name: loginResponse.customer.name || email.split("@")[0],
            email: loginResponse.customer.email,
            source: "callifo",
            customerId: loginResponse.customer.customerId,
          };
          localStorage.setItem("user", JSON.stringify(user));
          toast.success(`Welcome back, ${user.name}! 👋`);
          setIsSubmitting(false);
          await handlePostLoginActions(user.email, user.name);
        } else {
          setIsSubmitting(false);
          toast.error("Invalid credentials. Please check your password.");
        }
      } catch (loginError: any) {
        setIsSubmitting(false);
        if (loginError.response?.status === 401) {
          toast.error("Invalid credentials. Incorrect password.");
        } else {
          toast.error(loginError.response?.data?.message || loginError.message || "Login failed.");
        }
      }
    } catch (err: any) {
      setIsSubmitting(false);
      toast.error(err.response?.data?.message || err.message || "Something went wrong.");
    }
  };

  const handleCloseModal = () => {
    if (!isSubmitting) {
      setName(""); setEmail(""); setPassword(""); setShowPassword(false); setIsSignUp(false);
      onClose();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 99999,
        background: "rgba(8, 20, 45, 0.45)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
      onClick={(e) => e.target === e.currentTarget && handleCloseModal()}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "16px",
          overflow: "hidden",
          background: "#ffffff",
          boxShadow: "0 20px 60px rgba(0, 30, 80, 0.18), 0 4px 20px rgba(0, 30, 80, 0.1)",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            background: "linear-gradient(135deg, #0f3460 0%, #1a5276 50%, #1f618d 100%)",
            padding: "18px 28px 16px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
          <div style={{ position: "absolute", bottom: -20, left: -10, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
          <div style={{ position: "absolute", top: 10, right: 80, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />

          <button
            onClick={handleCloseModal}
            disabled={isSubmitting}
            style={{
              position: "absolute", top: 14, right: 14,
              background: "rgba(255,255,255,0.1)",
              border: "none", borderRadius: "8px",
              width: 30, height: 30,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "rgba(255,255,255,0.8)",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
          >
            <X size={15} />
          </button>

          <h2 style={{ margin: "0 0 5px 0", fontSize: "22px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.3px" }}>
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h2>
          <p style={{ margin: 0, fontSize: "13px", color: "rgba(200, 220, 255, 0.85)" }}>
            {isSignUp ? "Create your Callifo account" : "Sign in to access your account"}
          </p>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} style={{ padding: "24px 28px 26px" }}>

          {isSignUp && (
            <div style={{ marginBottom: "10px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>Full Name</label>
              <div style={{ position: "relative" }}>
                <User size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
                <input
                  type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="John Doe" disabled={isSubmitting} required={isSignUp}
                  style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px 10px 34px", fontSize: "13.5px", color: "#111827", border: "1.5px solid #e5e7eb", borderRadius: "10px", background: "#f9fafb", outline: "none", transition: "border-color 0.2s, box-shadow 0.2s" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#1a5276"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(26,82,118,0.1)"; e.currentTarget.style.background = "#fff"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "#f9fafb"; }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>Email Address</label>
            <div style={{ position: "relative" }}>
              <Mail size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="xyz@gmail.com" disabled={isSubmitting} required
                style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px 10px 34px", fontSize: "13.5px", color: "#111827", border: "1.5px solid #e5e7eb", borderRadius: "10px", background: "#f9fafb", outline: "none", transition: "border-color 0.2s, box-shadow 0.2s" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#1a5276"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(26,82,118,0.1)"; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "#f9fafb"; }}
              />
            </div>
          </div>

          <div style={{ marginBottom: !isSignUp ? "10px" : "16px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#374151", marginBottom: "6px" }}>Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
              <input
                type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" disabled={isSubmitting} required
                style={{ width: "100%", boxSizing: "border-box", padding: "10px 38px 10px 34px", fontSize: "13.5px", color: "#111827", border: "1.5px solid #e5e7eb", borderRadius: "10px", background: "#f9fafb", outline: "none", transition: "border-color 0.2s, box-shadow 0.2s" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#1a5276"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(26,82,118,0.1)"; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "#f9fafb"; }}
              />
              <button
                type="button" onClick={() => setShowPassword(!showPassword)} disabled={isSubmitting}
                style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9ca3af", padding: 4 }}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit" disabled={isSubmitting}
            style={{
              width: "100%", padding: "11px",
              background: isSubmitting ? "#7fa8c4" : "linear-gradient(135deg, #0f3460 0%, #1a5276 100%)",
              color: "#fff", border: "none", borderRadius: "10px",
              fontSize: "14px", fontWeight: 600,
              cursor: isSubmitting ? "not-allowed" : "pointer",
              letterSpacing: "0.2px",
              boxShadow: "0 4px 14px rgba(15, 52, 96, 0.3)",
              transition: "opacity 0.2s, transform 0.1s",
              marginBottom: "16px",
            }}
            onMouseEnter={e => { if (!isSubmitting) e.currentTarget.style.opacity = "0.92"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
            onMouseDown={e => { if (!isSubmitting) e.currentTarget.style.transform = "scale(0.99)"; }}
            onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
          >
            {isSubmitting ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <svg style={{ animation: "spin 1s linear infinite", width: 15, height: 15 }} viewBox="0 0 24 24">
                  <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
                  <path fill="currentColor" opacity="0.75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                {isSignUp ? "Creating Account..." : "Signing in..."}
              </span>
            ) : (
              isSignUp ? "Create Account" : "Sign In"
            )}
          </button>

          {isSignUp && (
            <p style={{ textAlign: "center", fontSize: "11.5px", color: "#9ca3af", marginBottom: "12px", lineHeight: 1.5 }}>
              By signing up, you agree to our{" "}
              <span style={{ color: "#1a5276", cursor: "pointer" }}>Terms of Service</span>
              {" "}and{" "}
              <span style={{ color: "#1a5276", cursor: "pointer" }}>Privacy Policy</span>
            </p>
          )}

          <p style={{ textAlign: "center", fontSize: "13px", color: "#6b7280", margin: 0 }}>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button
              type="button" onClick={() => setIsSignUp(!isSignUp)} disabled={isSubmitting}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#1a5276", fontWeight: 600, fontSize: "13px", padding: 0 }}
            >
              {isSignUp ? "Sign in" : "Create one"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}