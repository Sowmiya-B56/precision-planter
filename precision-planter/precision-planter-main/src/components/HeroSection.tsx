import heroImg from "@/assets/hero-robot.jpg";
import { Cpu, Leaf, Crosshair } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-hero overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Autonomous precision agriculture robot in crop field" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--hero-bg)/0.7)] to-[hsl(var(--hero-bg))]" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(hsl(var(--glow-green)/0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--glow-green)/0.3) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        {/* Nav */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-hero/80 backdrop-blur-md border-b border-[hsl(var(--glow-green)/0.1)]">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold text-hero">AgriBot</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-hero/70">
              <a href="#features" className="hover:text-hero transition-colors">Features</a>
              <a href="#dashboard" className="hover:text-hero transition-colors">Dashboard</a>
              <a href="#how-it-works" className="hover:text-hero transition-colors">How It Works</a>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mt-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-dark border border-[hsl(var(--glow-green)/0.2)] mb-8">
            <span className="w-2 h-2 rounded-full bg-[hsl(var(--glow-green))] animate-pulse-green" />
            <span className="text-sm text-hero/70">Autonomous Precision Agriculture</span>
          </div>

          <h1 className="font-heading text-5xl md:text-7xl font-bold text-hero leading-tight mb-6">
            Smart Farming,{" "}
            <span className="text-gradient-green">Precision</span>{" "}
            Results
          </h1>

          <p className="text-lg md:text-xl text-hero/60 max-w-2xl mb-10 leading-relaxed">
            An autonomous compact robot that plants crops with millimeter accuracy and removes weeds using AI-powered computer vision — reducing labor costs by 80%.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/control" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              <Cpu className="w-5 h-5" />
              Open Control Panel
            </Link>
            <a href="#features" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-surface-dark border border-[hsl(var(--glow-green)/0.2)] text-hero font-semibold hover:bg-surface-medium transition-colors">
              <Crosshair className="w-5 h-5" />
              Explore Features
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {[
            { value: "±2mm", label: "Planting Accuracy" },
            { value: "99.2%", label: "Weed Detection" },
            { value: "5 acres/hr", label: "Coverage Rate" },
            { value: "24/7", label: "Autonomous Operation" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface-dark/60 backdrop-blur border border-[hsl(var(--glow-green)/0.1)] rounded-xl p-6 text-center">
              <div className="font-heading text-3xl font-bold text-gradient-green mb-1">{stat.value}</div>
              <div className="text-sm text-hero/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
