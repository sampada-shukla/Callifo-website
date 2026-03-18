import { ArrowRight, Play, Users, PhoneCall, Activity, Clock } from "lucide-react";
import heroImage from "../../../assets/callifo3.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex flex-col">

      {/* ── BACKGROUND IMAGE WITH OVERLAY ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/50 via-slate-900/45 to-blue-900/50" />
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* ── DECORATIVE BLOBS ── */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-3xl z-0 pointer-events-none" />

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 flex-1 flex items-start">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">

          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Empowering Businesses with Strength, Backed by Reliability
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-center text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Smarter Call Management
            <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              for Growing Businesses
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-center text-sm sm:text-base text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Streamline your call management with AI-powered routing, real-time analytics, and seamless integrations. Handle customer calls more efficiently than ever before.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-300 mb-16">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Cancel anytime
            </div>
          </div>

          {/* ── STATS CARDS ── */}
          <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
            {[
              { icon: Activity, value: "99.9%", label: "Uptime", color: "green" },
              { icon: Clock, value: "24/7", label: "Support", color: "purple" },
            ].map(({ icon: Icon, value, label, color }) => (
              <div
                key={label}
                className="relative group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center hover:bg-white/15 transition-all hover:scale-105 hover:shadow-lg"
              >
                <div className={`w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center
                  ${color === 'cyan' ? 'bg-cyan-500/20 text-cyan-400' : ''}
                  ${color === 'blue' ? 'bg-blue-500/20 text-blue-400' : ''}
                  ${color === 'green' ? 'bg-green-500/20 text-green-400' : ''}
                  ${color === 'purple' ? 'bg-purple-500/20 text-purple-400' : ''}
                `}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{value}</div>
                <div className="text-xs text-gray-400 font-medium">{label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}