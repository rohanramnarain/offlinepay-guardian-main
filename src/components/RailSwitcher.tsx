import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Phone, MessageSquare, Radio } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const rails = [
  {
    id: "phone",
    label: "Phone",
    icon: Phone,
    description: "IVR with DTMF patterns. Shopper dials, enters OTP, gets instant auth.",
  },
  {
    id: "sms",
    label: "SMS",
    icon: MessageSquare,
    description: "Two-way SMS exchange. Shopper receives request, confirms via text, approval returns.",
  },
  {
    id: "radio",
    label: "Radio",
    icon: Radio,
    description: "Short-range radio→phone. Terminal broadcasts to shopper's phone via unlicensed ISM.",
  },
];

const RailSwitcher = () => {
  const [activeRail, setActiveRail] = useState("phone");
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="rail-switcher" ref={ref} className="py-20 px-4 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <Tabs value={activeRail} onValueChange={setActiveRail} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-background border border-border">
              {rails.map((rail, index) => (
                <TabsTrigger
                  key={rail.id}
                  value={rail.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <rail.icon className="h-4 w-4 mr-2" />
                  {rail.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="text-center mb-8">
              <p className="text-sm text-muted-foreground border-b border-primary/30 inline-block pb-2">
                We auto-route; you keep selling.
              </p>
            </div>

            {rails.map((rail) => (
              <TabsContent
                key={rail.id}
                value={rail.id}
                className="animate-fade-in"
              >
                <div className="bg-background border border-border rounded-lg p-8 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <rail.icon className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-lg text-foreground leading-relaxed">
                    {rail.description}
                  </p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default RailSwitcher;
