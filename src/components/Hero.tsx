import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/offlinepay-logo.png";
import { motion } from "framer-motion";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      {/* Animated glow effect */}
      <motion.div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3]
    }} transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }} />
      
      <div className="relative max-w-5xl mx-auto text-center z-10">
        <motion.img src={logo} alt="OfflinePay Logo" className="h-24 md:h-32 mx-auto mb-8 drop-shadow-[0_0_20px_rgba(0,163,224,0.3)]" initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: "easeOut"
      }} />
        
        <motion.h1 className="text-5xl md:text-7xl font-bold font-display mb-6 leading-tight" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2,
        ease: "easeOut"
      }}>
          Real-time card approvals
          <br />
          <span className="text-primary">when the internet is down.</span>
        </motion.h1>
        
        <motion.p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4,
        ease: "easeOut"
      }}>
          OfflinePay fails over to phone, SMS, or radio→phone to get a live AuthCode—without breaking PCI compliance.    
        </motion.p>
        
        <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6,
        ease: "easeOut"
      }}>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-8 py-6 shadow-glow transition-all duration-300 hover:scale-105" asChild>
            <a href="mailto:Rohan.ramnarain@gmail.com?subject=OfflinePay%20Pilot%20Request">
              Book a Pilot
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          
          <Button size="lg" variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10 font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105" asChild>
            <a href="#flow">See the Flow</a>
          </Button>
        </motion.div>
      </div>
    </section>;
};
export default Hero;