import { ShoppingCart, Pill, UtensilsCrossed } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const useCases = [
  {
    icon: ShoppingCart,
    title: "C-stores & Fuel",
    description: "Pumps and checkouts stay online during network failures.",
  },
  {
    icon: Pill,
    title: "Pharmacies",
    description: "Never turn away a prescription pickup due to connectivity.",
  },
  {
    icon: UtensilsCrossed,
    title: "Grocery/QSR",
    description: "Rush hours protected—failover keeps lines moving fast.",
  },
];

const UseCasesExpanded = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="use-cases" ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold font-display text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Use Cases
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-card text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-4">
                <useCase.icon className="h-7 w-7 text-primary" />
              </div>

              <h3 className="text-xl font-bold font-display mb-2">
                {useCase.title}
              </h3>

              <p className="text-sm text-muted-foreground">
                {useCase.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCasesExpanded;
