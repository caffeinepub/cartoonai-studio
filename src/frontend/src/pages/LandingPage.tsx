import {
  ArrowRight,
  ChevronRight,
  Download,
  Eye,
  Film,
  Sparkles,
  Wand2,
} from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import GradientButton from "../components/GradientButton";

const features = [
  {
    icon: Wand2,
    title: "Style Transfer",
    desc: "Transform any video into stunning cartoon art with 6 unique styles.",
  },
  {
    icon: Film,
    title: "Motion Preservation",
    desc: "AI-powered algorithms maintain smooth motion and facial expressions.",
  },
  {
    icon: Download,
    title: "Multi-format Export",
    desc: "Export in MP4, GIF, or WebM at resolutions up to 4K.",
  },
  {
    icon: Eye,
    title: "Real-time Preview",
    desc: "See your cartoon output alongside the original in real time.",
  },
];

const showcaseStyles = [
  {
    name: "Anime",
    origGrad: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    cartGrad: "linear-gradient(135deg, #1a1040 0%, #6D28D9 60%, #0891B2 100%)",
  },
  {
    name: "2D Cartoon",
    origGrad: "linear-gradient(135deg, #1e1e2e 0%, #383851 100%)",
    cartGrad: "linear-gradient(135deg, #0f172a 0%, #7C3AED 60%, #EC4899 100%)",
  },
  {
    name: "Comic Book",
    origGrad: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
    cartGrad: "linear-gradient(135deg, #0f0f0f 0%, #B91C1C 50%, #F59E0B 100%)",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ background: "#0D0D0F" }}>
      {/* Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl glass-nav rounded-2xl px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-btn flex items-center justify-center">
            <Sparkles size={15} className="text-white" />
          </div>
          <span className="font-bold text-base gradient-text">
            CartoonAI Studio
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <a
            href="#features"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Pricing
          </a>
        </div>
        <GradientButton
          variant="outline"
          size="sm"
          onClick={() => navigate("/auth")}
        >
          Sign In
        </GradientButton>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-24 px-4 text-center relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 blur-[100px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, #7C3AED 0%, #06B6D4 100%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6 animate-fade-in-up"
            style={{
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.3)",
              color: "#A78BFA",
            }}
          >
            <Sparkles size={12} /> AI-Powered Video Cartoonization
          </div>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in-up animate-delay-100"
            style={{ lineHeight: 1.1 }}
          >
            Turn Any Video Into A{" "}
            <span className="gradient-text">Cartoon Masterpiece</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up animate-delay-200">
            Upload your video, choose from 6 stunning art styles, and let our AI
            transform it into breathtaking cartoon animation — in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-300">
            <GradientButton
              size="lg"
              onClick={() => navigate("/auth")}
              className="gap-2"
            >
              Start Creating — It&apos;s Free <ArrowRight size={18} />
            </GradientButton>
            <GradientButton
              variant="outline"
              size="lg"
              onClick={() => navigate("/auth")}
              className="gap-2"
            >
              Watch Demo <Eye size={18} />
            </GradientButton>
          </div>
          <p className="text-xs text-muted-foreground mt-4 animate-fade-in-up animate-delay-400">
            No credit card required · 5 free videos per month
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to create
            </h2>
            <p className="text-muted-foreground text-lg">
              Professional tools, simplified for everyone
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="glass-card rounded-2xl p-6 card-hover animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(6,182,212,0.2) 100%)",
                  }}
                >
                  <f.icon size={20} style={{ color: "#A78BFA" }} />
                </div>
                <h3 className="font-semibold text-sm mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Showcase */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See the transformation
            </h2>
            <p className="text-muted-foreground text-lg">
              Real videos, stunning cartoon outputs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcaseStyles.map((s) => (
              <div
                key={s.name}
                className="glass-card rounded-2xl overflow-hidden card-hover"
              >
                <div className="grid grid-cols-2 gap-0">
                  <div className="relative h-40">
                    <div
                      className="absolute inset-0"
                      style={{ background: s.origGrad }}
                    />
                    <div className="absolute bottom-2 left-2 text-xs font-medium text-white/70 bg-black/40 px-2 py-0.5 rounded">
                      Original
                    </div>
                  </div>
                  <div className="relative h-40">
                    <div
                      className="absolute inset-0"
                      style={{ background: s.cartGrad }}
                    />
                    <div
                      className="absolute bottom-2 right-2 text-xs font-medium text-white/90 px-2 py-0.5 rounded"
                      style={{ background: "rgba(124,58,237,0.5)" }}
                    >
                      Cartoon
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm">{s.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    AI-powered style transfer
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground text-lg mb-12">
            Start free, upgrade when you need more
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="glass-card rounded-2xl p-8">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                Free
              </div>
              <div className="text-4xl font-bold mb-2">
                $0
                <span className="text-lg text-muted-foreground font-normal">
                  /mo
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                Perfect for getting started
              </p>
              <ul className="space-y-3 text-sm">
                {[
                  "5 videos/month",
                  "720p max resolution",
                  "4 cartoon styles",
                  "MP4 export only",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <ChevronRight size={14} style={{ color: "#7C3AED" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <GradientButton
                variant="outline"
                className="w-full mt-6"
                onClick={() => navigate("/auth")}
              >
                Get Started
              </GradientButton>
            </div>
            <div
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(124,58,237,0.25) 0%, rgba(6,182,212,0.15) 100%)",
                border: "1px solid rgba(124,58,237,0.4)",
              }}
            >
              <div className="text-xs font-semibold uppercase tracking-widest mb-4 gradient-text">
                Pro
              </div>
              <div className="text-4xl font-bold mb-2">
                $19
                <span className="text-lg text-muted-foreground font-normal">
                  /mo
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                For power users and creators
              </p>
              <ul className="space-y-3 text-sm">
                {[
                  "Unlimited videos",
                  "4K resolution",
                  "All 6 styles",
                  "MP4 / GIF / WebM export",
                  "Priority processing",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <ChevronRight size={14} style={{ color: "#06B6D4" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <GradientButton
                className="w-full mt-6"
                onClick={() => navigate("/auth")}
              >
                Start Pro Trial
              </GradientButton>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto glass-card rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to create?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of creators who use CartoonAI Studio every day.
          </p>
          <GradientButton
            size="lg"
            onClick={() => navigate("/auth")}
            className="gap-2"
          >
            Start Creating — It&apos;s Free <ArrowRight size={18} />
          </GradientButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Sparkles size={16} style={{ color: "#7C3AED" }} />
            <span className="font-bold gradient-text">CartoonAI Studio</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 CartoonAI Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
