import { Leaf } from "lucide-react";

const FooterSection = () => (
  <footer className="bg-hero py-12 border-t border-[hsl(var(--glow-green)/0.1)]">
    <div className="container mx-auto px-6 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <Leaf className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-heading text-lg font-bold text-hero">AgriBot</span>
      </div>
      <p className="text-sm text-hero/40">
        Autonomous Precision Agriculture — Research & Development Project
      </p>
    </div>
  </footer>
);

export default FooterSection;
