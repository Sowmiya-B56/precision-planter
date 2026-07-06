import { Eye, Navigation, Sprout, Scissors, Battery, Wifi } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "AI Vision System",
    desc: "Deep learning-based computer vision identifies crops vs weeds with 99.2% accuracy using RGB + multispectral cameras.",
  },
  {
    icon: Navigation,
    title: "RTK-GPS Navigation",
    desc: "Centimeter-level GPS positioning enables precise row-following and autonomous field mapping without human intervention.",
  },
  {
    icon: Sprout,
    title: "Precision Planting",
    desc: "Robotic arm plants seeds at exact depth and spacing (±2mm accuracy) optimized per crop type and soil conditions.",
  },
  {
    icon: Scissors,
    title: "Mechanical Weeding",
    desc: "Targeted micro-blade system removes weeds without herbicides, preserving soil health and reducing chemical usage by 95%.",
  },
  {
    icon: Battery,
    title: "Solar + Battery Power",
    desc: "Integrated solar panels extend runtime to 16+ hours. Autonomous docking station for overnight charging.",
  },
  {
    icon: Wifi,
    title: "IoT Cloud Connectivity",
    desc: "Real-time data streaming to cloud dashboard. Remote monitoring, OTA updates, and fleet management capabilities.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Capabilities</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Engineered for Precision
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every component is designed for autonomous, chemical-free crop management at scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-card-foreground mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
