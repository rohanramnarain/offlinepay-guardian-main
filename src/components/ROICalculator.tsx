import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const ROICalculator = () => {
  const [outages, setOutages] = useState(4);
  const [avgTicket, setAvgTicket] = useState(50);
  const [transactions, setTransactions] = useState(100);
  const { ref, isVisible } = useScrollAnimation(0.2);

  const annualSavings = outages * avgTicket * transactions;
  const offlinepayCost = annualSavings * 0.05;
  const netSavings = annualSavings - offlinepayCost;

  return (
    <section ref={ref} className="py-20 px-4 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-3">
            ROI Mini Calculator
          </h2>
          <p className="text-muted-foreground">
            See how much you could save during outages
          </p>
        </motion.div>

        <motion.div 
          className="bg-background border border-border rounded-xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div>
              <Label htmlFor="outages" className="text-sm mb-2 block">
                Outages per year
              </Label>
              <Input
                id="outages"
                type="number"
                value={outages}
                onChange={(e) => setOutages(Number(e.target.value))}
                className="bg-card"
              />
            </div>

            <div>
              <Label htmlFor="ticket" className="text-sm mb-2 block">
                Avg ticket ($)
              </Label>
              <Input
                id="ticket"
                type="number"
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="bg-card"
              />
            </div>

            <div>
              <Label htmlFor="transactions" className="text-sm mb-2 block">
                Transactions lost per outage
              </Label>
              <Input
                id="transactions"
                type="number"
                value={transactions}
                onChange={(e) => setTransactions(Number(e.target.value))}
                className="bg-card"
              />
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Annual lost sales prevented</p>
                <p className="text-4xl font-bold font-display text-primary">
                  ${annualSavings.toLocaleString()}
                </p>
              </div>
              
              <Calculator className="h-12 w-12 text-primary/30" />
            </div>

            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">OfflinePay cost (5%)</span>
                <span className="font-semibold">-${offlinepayCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                <span>Net savings</span>
                <span className="text-primary">${netSavings.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ROICalculator;
