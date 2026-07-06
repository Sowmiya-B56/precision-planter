import { useState, useEffect } from "react";
import { Activity, MapPin, Thermometer, Droplets, Battery, Wifi, Zap, Clock } from "lucide-react";

const DashboardSection = () => {
  const [batteryLevel, setBatteryLevel] = useState(78);
  const [speed, setSpeed] = useState(1.2);
  const [planted, setPlanted] = useState(1247);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlanted((p) => p + Math.floor(Math.random() * 3));
      setSpeed(+(1.0 + Math.random() * 0.5).toFixed(1));
      setBatteryLevel((b) => Math.max(20, b - Math.random() * 0.3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="dashboard" className="py-24 bg-dashboard">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[hsl(var(--glow-green))] uppercase tracking-wider">Live Monitor</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-dashboard mt-3 mb-4">
            Real-Time Dashboard
          </h2>
          <p className="text-dashboard/50 max-w-2xl mx-auto">
            Monitor your AgriBot fleet from anywhere with real-time telemetry and field analytics.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Status Cards */}
          <div className="space-y-6">
            <StatusCard icon={Activity} label="Status" value="Active — Planting" accent />
            <StatusCard icon={Battery} label="Battery" value={`${batteryLevel.toFixed(0)}%`} />
            <StatusCard icon={Zap} label="Speed" value={`${speed} km/h`} />
            <StatusCard icon={Clock} label="Uptime" value="14h 23m" />
          </div>

          {/* Field Map */}
          <div className="lg:col-span-1 bg-surface-dark rounded-2xl border border-[hsl(var(--glow-green)/0.1)] p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-[hsl(var(--glow-green))]" />
              <span className="text-sm font-semibold text-dashboard">Field Map — Zone A3</span>
            </div>
            <div className="flex-1 relative rounded-xl overflow-hidden bg-surface-medium min-h-[300px]">
              {/* Simulated field grid */}
              <div className="absolute inset-0 p-4">
                {Array.from({ length: 8 }).map((_, row) => (
                  <div key={row} className="flex gap-1 mb-1">
                    {Array.from({ length: 12 }).map((_, col) => {
                      const done = row * 12 + col < 64;
                      const current = row * 12 + col >= 62 && row * 12 + col < 65;
                      return (
                        <div
                          key={col}
                          className={`flex-1 h-6 rounded-sm transition-all ${
                            current
                              ? "bg-[hsl(var(--glow-green))] glow-green animate-pulse-green"
                              : done
                              ? "bg-primary/40"
                              : "bg-[hsl(var(--hero-foreground)/0.05)]"
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              {/* Legend */}
              <div className="absolute bottom-3 left-3 flex gap-4 text-xs text-dashboard/50">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-primary/40" /> Completed</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[hsl(var(--glow-green))]" /> Active</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[hsl(var(--hero-foreground)/0.05)]" /> Pending</span>
              </div>
            </div>
          </div>

          {/* Environment & Stats */}
          <div className="space-y-6">
            <div className="bg-surface-dark rounded-2xl border border-[hsl(var(--glow-green)/0.1)] p-6">
              <span className="text-sm font-semibold text-dashboard mb-4 block">Environment</span>
              <div className="space-y-4">
                <EnvRow icon={Thermometer} label="Soil Temp" value="24°C" />
                <EnvRow icon={Droplets} label="Soil Moisture" value="42%" />
                <EnvRow icon={Wifi} label="Signal" value="Strong" />
              </div>
            </div>

            <div className="bg-surface-dark rounded-2xl border border-[hsl(var(--glow-green)/0.1)] p-6">
              <span className="text-sm font-semibold text-dashboard mb-4 block">Session Stats</span>
              <div className="space-y-3">
                <StatRow label="Seeds Planted" value={planted.toLocaleString()} />
                <StatRow label="Weeds Removed" value="389" />
                <StatRow label="Area Covered" value="2.4 acres" />
                <StatRow label="Errors" value="0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatusCard = ({ icon: Icon, label, value, accent }: { icon: any; label: string; value: string; accent?: boolean }) => (
  <div className="bg-surface-dark rounded-2xl border border-[hsl(var(--glow-green)/0.1)] p-5 flex items-center gap-4">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent ? "bg-[hsl(var(--glow-green)/0.15)]" : "bg-surface-medium"}`}>
      <Icon className={`w-5 h-5 ${accent ? "text-[hsl(var(--glow-green))]" : "text-dashboard/50"}`} />
    </div>
    <div>
      <div className="text-xs text-dashboard/40">{label}</div>
      <div className={`font-heading font-semibold ${accent ? "text-[hsl(var(--glow-green))]" : "text-dashboard"}`}>{value}</div>
    </div>
  </div>
);

const EnvRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2 text-dashboard/50">
      <Icon className="w-4 h-4" />
      <span className="text-sm">{label}</span>
    </div>
    <span className="text-sm font-semibold text-dashboard">{value}</span>
  </div>
);

const StatRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between">
    <span className="text-sm text-dashboard/40">{label}</span>
    <span className="text-sm font-semibold text-[hsl(var(--glow-green))]">{value}</span>
  </div>
);

export default DashboardSection;
