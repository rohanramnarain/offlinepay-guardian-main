import { Badge } from "@/components/ui/badge";
import { Zap, Clock, Shield, Target } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const stats = [
  { icon: Zap, label: "<3s target", description: "Approval response time" },
  { icon: Clock, label: "3 rails", description: "Phone, SMS, Radio" },
  { icon: Shield, label: "PCI-first", description: "Zero PAN/CVV exposure" },
  { icon: Target, label: "Zero downtime", description: "During outages" },
];

const KeyStatsBar = () => {
  const { ref, isVisible } = useScrollAnimation(0.3);

  return (
    <section ref={ref} className="py-12 px-4 bg-card/30 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <stat.icon className="h-4 w-4 text-primary" />
                <Badge variant="outline" className="border-primary/50 text-primary font-bold text-sm">
                  {stat.label}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyStatsBar;
