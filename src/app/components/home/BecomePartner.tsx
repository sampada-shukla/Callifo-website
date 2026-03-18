import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, Users, TrendingUp, Globe, CheckCircle, Target, ArrowRight, Sparkles, Star, Zap } from "lucide-react";
import { submitPartnerApplication } from "../../../../api/partnerProgram";
import partnerImage from "../../../assets/callifo5.jpg";
import teamImage from "../../../assets/callifo3.jpg";
import meetingImage from "../../../assets/callifo4.jpg";
import partnerBgImage from "../../../assets/partnerbackgroundimage.jpg";
import productBgImage from "../../../assets/productcallifoimage.jpg";
import { useNavigate } from "react-router";

// ── DATA ──────────────────────────────────────────────────────────────────────

const benefits = [
  { icon: Award, title: "Grow Your Business", description: "Join 96,700+ professional community and grow your revenue with new projects.", gradient: "from-cyan-400 to-blue-500", light: "bg-cyan-50", text: "text-cyan-600" },
  { icon: Users, title: "Access to Leads", description: "Get qualified leads from businesses actively looking for Callifo solutions.", gradient: "from-violet-400 to-purple-600", light: "bg-violet-50", text: "text-violet-600" },
  { icon: TrendingUp, title: "Recurring Revenue", description: "Earn ongoing commissions and build long-term client relationships.", gradient: "from-emerald-400 to-teal-500", light: "bg-emerald-50", text: "text-emerald-600" },
  { icon: Globe, title: "Global Network", description: "Connect with partners worldwide and share best practices.", gradient: "from-rose-400 to-pink-600", light: "bg-rose-50", text: "text-rose-600" },
];

const whyPartner = [
  { title: "No Upfront Costs", description: "Join our partner program at no cost and start earning from day one.", icon: Zap, gradient: "from-cyan-400 to-blue-500", hover: "hover:border-cyan-200", glow: "shadow-cyan-500/20" },
  { title: "Flexible Partnership Models", description: "Choose the partnership level that works best for your business.", icon: Star, gradient: "from-violet-400 to-purple-600", hover: "hover:border-violet-200", glow: "shadow-violet-500/20" },
  { title: "Dedicated Partner Portal", description: "Access resources, track leads, and manage opportunities in one place.", icon: Sparkles, gradient: "from-emerald-400 to-teal-500", hover: "hover:border-emerald-200", glow: "shadow-emerald-500/20" },
  { title: "Growing Market", description: "Tap into the expanding call management solutions market.", icon: TrendingUp, gradient: "from-rose-400 to-pink-600", hover: "hover:border-rose-200", glow: "shadow-rose-500/20" },
];

const productFeatures = [
  { title: "Marketing Support", description: "Co-branded materials and marketing resources" },
  { title: "Training & Certification", description: "Comprehensive partner training programs" },
  { title: "Technical Support", description: "Dedicated partner success team" },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────

const mapPartnerType = (type: string) => type === "distributor" ? "distributor" : "channel_partner";
const mapExperience = (exp: string) => ["0-1", "1-3", "3-5", "5-10", "10+"].includes(exp) ? exp : "0-1";
const mapBusinessType = (partnerType: string) => {
  switch (partnerType) {
    case "technology": return "Technology";
    case "reseller": return "Reseller";
    case "implementation": return "Consulting";
    default: return "Other";
  }
};

// ── ANIMATED COUNTER ──────────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix, prefix }: { value: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(current);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  const display = value < 10 ? count.toFixed(1) : Math.floor(count).toLocaleString();
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// ── COMPONENT ─────────────────────────────────────────────────────────────────

export function BecomePartner() {
  const [activeTab, setActiveTab] = useState<"become" | "directory">("become");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("user"));
  const [formData, setFormData] = useState({
    companyName: "", contactName: "", email: "", phone: "",
    country: "", city: "", website: "", companySize: "",
    partnerType: "", experience: "", message: "",
  });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoggedIn) {
    alert("Please log in to submit a partner application.");
    navigate("/", { state: { openLogin: true } });
    return;
    }

    setIsSubmitting(true);
    const required = ["companyName", "contactName", "email", "phone", "country", "city", "companySize", "partnerType", "experience"];
    if (required.some((f) => !formData[f as keyof typeof formData])) {
      alert("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }
    try {
      const payload = {
        contactInformation: { fullName: formData.contactName, email: formData.email, phone: formData.phone },
        companyInformation: { companyName: formData.companyName, website: formData.website || "", country: formData.country, city: formData.city },
        businessDetails: { businessType: mapBusinessType(formData.partnerType), yearsInBusiness: mapExperience(formData.experience), numberOfEmployees: formData.companySize, existingClients: 0 },
        partnershipDetails: { joinAs: mapPartnerType(formData.partnerType), motivation: formData.message || "No additional information provided" },
        source: "callifo",
      };
      await submitPartnerApplication(payload);
      alert("Thank you for your interest! We'll review your application and get back to you within 48 hours.");
      setFormData({ companyName: "", contactName: "", email: "", phone: "", country: "", city: "", website: "", companySize: "", partnerType: "", experience: "", message: "" });
    } catch (error: any) {
      const msg = error.response?.data?.message || error.message || "Submission failed. Please try again.";
      alert(`Application submission failed: ${msg}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] flex items-center bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-cyan-100/60 rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #0e7490 1px, transparent 0)", backgroundSize: "28px 28px" }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="pl-6 lg:pl-12"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-200 text-cyan-600 text-xs font-semibold mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                96,700+ Partners Worldwide
              </motion.div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-[1.05] tracking-tight">
                Find a
                <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                  Callifo Partner
                </span>
                <span className="block text-gray-400 text-4xl sm:text-5xl font-light mt-1">in Your Area</span>
              </h1>

              <p className="text-lg text-gray-500 mb-4 max-w-lg leading-relaxed">
                Connect with certified partners who specialize in implementation, training, and seamless integration.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setActiveTab("become")}
                  className={`group px-8 py-4 font-bold rounded-2xl transition-all hover:scale-105 flex items-center gap-2 justify-center ${
                    activeTab === "become"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-xl hover:shadow-cyan-500/25"
                      : "bg-white border-2 border-gray-200 text-gray-700 hover:border-cyan-300 hover:bg-cyan-50 shadow-sm"
                  }`}
                >
                  Become a Partner
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => setActiveTab("directory")}
                  className={`px-8 py-4 font-bold rounded-2xl transition-all hover:scale-105 ${
                    activeTab === "directory"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-xl hover:shadow-cyan-500/25"
                      : "bg-white border-2 border-gray-200 text-gray-700 hover:border-cyan-300 hover:bg-cyan-50 shadow-sm"
                  }`}
                >
                  Partner Directory
                </button>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 rounded-3xl blur-md opacity-30" />
                <div className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-2xl shadow-blue-100">
                  <img src={partnerImage} alt="Partner collaboration" className="w-full h-auto object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BECOME A PARTNER TAB
      ══════════════════════════════════════════════════════ */}
      {activeTab === "become" && (
        <>
          {/* Benefits */}
          <section
            className="py-20 relative overflow-hidden"
            style={{ backgroundImage: `url(${partnerBgImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <div className="absolute inset-0 bg-white/30" />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-4xl font-black text-gray-900 mb-3">
                  Why Join Our <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Partner Network</span>
                </h2>
                <p className="text-white max-w-xl mx-auto text-sm">Everything you need to grow your business with Callifo</p>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="group bg-white border border-gray-100 rounded-3xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <benefit.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          

          {/* Product Features + Why Partner */}
          <section
            className="py-20 relative overflow-hidden"
            style={{ backgroundImage: `url(${productBgImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <div className="absolute inset-0 bg-white/75" />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-5xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-600 text-xs font-semibold mb-6">
                      <Target className="w-3.5 h-3.5" />
                      Our Promise
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-5 leading-tight">
                      A product people
                      <span className="block text-cyan-600">fall in love with</span>
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-8 text-sm drop-shadow-sm">
                      Callifo is more than just a call management system – it's a complete business transformation platform. Our partners help organizations unlock the full potential through expert implementation, customization, and ongoing support.
                    </p>
                    <div className="space-y-3">
                      {productFeatures.map((feature, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 hover:border-cyan-200 hover:shadow-md transition-all group"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500 group-hover:border-cyan-500 transition-all">
                            <CheckCircle className="w-5 h-5 text-cyan-500 group-hover:text-white transition-colors" />
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 text-sm">{feature.title}</div>
                            <div className="text-gray-400 text-xs mt-0.5">{feature.description}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Why Partner — colored cards */}
                  <div className="grid grid-cols-2 gap-4">
                    {whyPartner.map((item, index) => (
                      <motion.div
                        key={index}
                        className={`group p-5 rounded-2xl bg-white border-2 border-gray-100 ${item.hover} hover:shadow-lg transition-all duration-300`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                      >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3 shadow-md ${item.glow}`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h4>
                        <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Application Form */}
          <section id="partner-form" className="py-16 bg-gradient-to-br from-slate-50 via-cyan-50/30 to-blue-50/40 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-50/80 rounded-full blur-[100px]" />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-4xl font-black text-gray-900 mb-2">
                  Start Your <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Application</span>
                </h2>
                <p className="text-gray-400 text-sm">Fill out the form below and we'll get back to you within 48 hours</p>
              </motion.div>

              <motion.div
                className="relative max-w-6xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-200 via-blue-200 to-violet-200 rounded-3xl blur-sm opacity-70" />
                <div className="relative bg-white rounded-3xl p-8 shadow-xl" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <form onSubmit={handleSubmit}>
                    {/* Row 1 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      {[
                        { label: "Company Name", name: "companyName", type: "text", placeholder: "Your company name", required: true },
                        { label: "Contact Name", name: "contactName", type: "text", placeholder: "Your full name", required: true },
                        { label: "Email Address", name: "email", type: "email", placeholder: "your@email.com", required: true },
                        { label: "Phone Number", name: "phone", type: "tel", placeholder: "+1 234 567 8900", required: true },
                      ].map((field) => (
                        <div key={field.name}>
                          <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                            {field.label} {field.required && <span className="text-cyan-500">*</span>}
                          </label>
                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            required={field.required}
                            placeholder={field.placeholder}
                            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-cyan-400 focus:bg-white focus:outline-none transition-all text-gray-900 text-sm placeholder:text-gray-300"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      {[
                        { label: "Country", name: "country", type: "text", placeholder: "Your country", required: true },
                        { label: "City", name: "city", type: "text", placeholder: "Your city", required: true },
                        { label: "Company Website", name: "website", type: "url", placeholder: "https://yourcompany.com", required: false },
                      ].map((field) => (
                        <div key={field.name}>
                          <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                            {field.label} {field.required && <span className="text-cyan-500">*</span>}
                          </label>
                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            required={field.required}
                            placeholder={field.placeholder}
                            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-cyan-400 focus:bg-white focus:outline-none transition-all text-gray-900 text-sm placeholder:text-gray-300"
                          />
                        </div>
                      ))}
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">Company Size <span className="text-cyan-500">*</span></label>
                        <select name="companySize" value={formData.companySize} onChange={handleChange} required className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-cyan-400 focus:bg-white focus:outline-none transition-all text-gray-900 text-sm">
                          <option value="">Select size</option>
                          <option value="1-10">1-10 employees</option>
                          <option value="11-50">11-50 employees</option>
                          <option value="51-200">51-200 employees</option>
                          <option value="201-500">201-500 employees</option>
                          <option value="500+">500+ employees</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">Partner Type <span className="text-cyan-500">*</span></label>
                        <select name="partnerType" value={formData.partnerType} onChange={handleChange} required className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-cyan-400 focus:bg-white focus:outline-none transition-all text-gray-900 text-sm">
                          <option value="">Select type</option>
                          <option value="reseller">Reseller Partner</option>
                          <option value="distributor">Distributor</option>
                          <option value="implementation">Implementation Partner</option>
                          <option value="technology">Technology Partner</option>
                          <option value="referral">Referral Partner</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">Years of Experience <span className="text-cyan-500">*</span></label>
                        <select name="experience" value={formData.experience} onChange={handleChange} required className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-cyan-400 focus:bg-white focus:outline-none transition-all text-gray-900 text-sm">
                          <option value="">Select experience</option>
                          <option value="0-1">0-1 years</option>
                          <option value="1-3">1-3 years</option>
                          <option value="3-5">3-5 years</option>
                          <option value="5-10">5-10 years</option>
                          <option value="10+">10+ years</option>
                        </select>
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">Additional Information</label>
                        <textarea name="message" value={formData.message} onChange={handleChange} rows={2} placeholder="Tell us why you want to become a partner..." className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-cyan-400 focus:bg-white focus:outline-none transition-all text-gray-900 text-sm placeholder:text-gray-300 resize-none" />
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-center">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-auto px-12 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-sm transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        {isSubmitting ? "Submitting..." : "Submit Application →"}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </section>
        </>
      )}

      {/* ══════════════════════════════════════════════════════
          PARTNER DIRECTORY TAB
      ══════════════════════════════════════════════════════ */}
      {activeTab === "directory" && (
        <>
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="text-4xl font-black text-gray-900 mb-4">
                  Browse Our <span className="text-cyan-600">Partner Network</span>
                </h2>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Our partners are there to make your Callifo experience more pleasant and productive – from choosing a subscription plan to product implementation, customization, and employee training. Callifo partners can also help you set up integrations with third-party apps and services.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-6">
                {[
                  { img: teamImage, label: "Implementation" },
                  { img: meetingImage, label: "Consulting" },
                  { img: partnerImage, label: "Technology" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    whileHover={{ y: -6 }}
                  >
                    <img src={item.img} alt="Partner" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-cyan-500 text-white text-xs font-bold rounded-full shadow">{item.label}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA with background image */}
          <section
            className="py-10 relative overflow-hidden"
            style={{ backgroundImage: `url(${teamImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/80 via-slate-900/75 to-blue-900/80" />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                className="max-w-2xl mx-auto text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-12 shadow-xl">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyan-500/25">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-black text-white mb-3">
                    Ready to Partner <span className="text-cyan-300">with Us?</span>
                  </h2>
                  <p className="text-white/60 mb-8 text-sm leading-relaxed">
                    Join our growing network of partners and help businesses transform their call management experience.
                  </p>
                  <button
                    onClick={() => setActiveTab("become")}
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-2xl hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/25 transition-all"
                  >
                    Become a Partner Today
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}