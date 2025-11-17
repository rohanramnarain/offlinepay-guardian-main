import { ShoppingBag, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const TwoCardExplainer = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        <motion.div 
          className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-card"
          initial={{ opacity: 0, x: -30 }}
          animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
            <ShoppingBag className="h-7 w-7 text-primary" />
          </div>
          
          <h3 className="text-2xl font-bold font-display mb-3">
            Keep Selling
          </h3>
          
          <p className="text-muted-foreground leading-relaxed">
            Internet outage? Your terminals automatically switch to phone, SMS, or radio. 
            Shoppers get approved in real-time. No lost sales, no frustrated customers.
          </p>
        </motion.div>

        <motion.div 
          className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-card"
          initial={{ opacity: 0, x: 30 }}
          animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          
          <h3 className="text-2xl font-bold font-display mb-3">
            Keep It Clean
          </h3>
          
          <p className="text-muted-foreground leading-relaxed">
            Zero PAN or CVV on backup rails. Tokenized requests only. 
            IVR patterns keep phones out of PCI scope. Your compliance stays pristine.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TwoCardExplainer;
