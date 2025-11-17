import { Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const PricingSnapshot = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="pricing" ref={ref} className="py-20 px-4 bg-card/30">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div 
          className="inline-flex items-center gap-2 mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
        >
          <Zap className="h-6 w-6 text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold font-display">
            Pricing Snapshot
          </h2>
        </motion.div>

        <motion.div 
          className="bg-background border border-primary/30 rounded-xl p-8 shadow-card"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="mb-4">
            <span className="text-5xl font-bold font-display text-primary">5%</span>
            <span className="text-xl text-muted-foreground ml-2">success-based</span>
          </div>
          
          <p className="text-2xl font-semibold text-foreground mb-2">
            No-outage, no-fee.
          </p>
          
          <p className="text-muted-foreground">
            Pay only when we save the sale. Zero monthly minimums.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSnapshot;
