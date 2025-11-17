import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const steps = [
  "Internet down detected",
  "Auto-failover to backup rail",
  "Signed request sent",
  "Shopper confirms OTP",
  "AuthCode received",
  "Receipt prints",
];

const LiveFlowDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { ref, isVisible } = useScrollAnimation(0.2);

  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section id="flow" ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold font-display text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Live Flow Demo
        </motion.h2>

        <div className="grid md:grid-cols-6 gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={`relative flex flex-col items-center text-center transition-all duration-500 ${
                index === currentStep
                  ? "scale-110"
                  : index < currentStep
                  ? "opacity-60"
                  : "opacity-40"
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-500 ${
                  index < currentStep
                    ? "bg-primary/20 border-2 border-primary"
                    : index === currentStep
                    ? "bg-primary shadow-glow"
                    : "bg-muted border-2 border-border"
                }`}
              >
                {index < currentStep ? (
                  <Check className="h-6 w-6 text-primary" />
                ) : (
                  <span
                    className={`font-bold ${
                      index === currentStep ? "text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </span>
                )}
              </div>

              <p
                className={`text-sm font-medium transition-colors duration-500 ${
                  index === currentStep
                    ? "text-primary"
                    : index < currentStep
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {step}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveFlowDemo;
