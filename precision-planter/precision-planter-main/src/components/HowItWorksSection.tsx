import { ScanLine, Brain, Cog, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: ScanLine,
    step: "01",
    title: "Scan & Map",
    desc: "RTK-GPS and LiDAR create a centimeter-accurate 3D field map. The robot identifies row patterns, obstacles, and soil conditions.",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI Detection",
    desc: "Onboard CNN model processes camera feeds to classify plants vs weeds in real-time at 30 FPS with edge inference.",
  },
  {
    icon: Cog,
    step: "03",
    title: "Precision Action",
    desc: "Robotic actuators perform targeted planting or mechanical weeding with sub-centimeter accuracy — zero chemicals needed.",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Report & Optimize",
    desc: "All data streams to the cloud dashboard. ML models continuously improve detection accuracy and optimize field paths.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Process</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From field scanning to autonomous action — a fully integrated pipeline.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%_-_16px)] w-[calc(100%_-_32px)] h-px bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="bg-card border border-border rounded-2xl p-8 h-full hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <s.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-heading text-3xl font-bold text-primary/20">{s.step}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-card-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
