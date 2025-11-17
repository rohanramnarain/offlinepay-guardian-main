import { Code } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";
const DevCorner = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation(0.2);
  return <section id="developers" ref={ref} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div className="flex items-center justify-between mb-8" initial={{
        opacity: 0,
        y: 20
      }} animate={isVisible ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: 20
      }} transition={{
        duration: 0.6
      }}>
          <div className="flex items-center gap-3">
            <Code className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold font-display">Dev Corner</h2>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">All rails will be operational in 2026          </span>
          </div>
        </motion.div>

        <motion.div className="bg-card border border-border rounded-xl p-6 overflow-x-auto" initial={{
        opacity: 0,
        scale: 0.95
      }} animate={isVisible ? {
        opacity: 1,
        scale: 1
      } : {
        opacity: 0,
        scale: 0.95
      }} transition={{
        duration: 0.6,
        delay: 0.2
      }}>
          <pre className="text-sm text-foreground font-mono">
            <code>{`// Quick integration example
import { OfflinePay } from '@offlinepay/sdk';

const payment = await OfflinePay.process({
  amount: 49.99,
  fallback: ['phone', 'sms', 'radio'],
  merchant_id: 'your_merchant_id'
});

// Auto-failover happens transparently
console.log(payment.status); // 'approved'
console.log(payment.rail_used); // 'phone'`}</code>
          </pre>
        </motion.div>

        <motion.p className="text-center text-sm text-muted-foreground mt-4" initial={{
        opacity: 0
      }} animate={isVisible ? {
        opacity: 1
      } : {
        opacity: 0
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }}>
          SDK available in Node.js, Python, Java, and REST API
        </motion.p>
      </div>
    </section>;
};
export default DevCorner;