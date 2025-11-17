const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold font-display mb-2">
              OfflinePay
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              OfflinePay never transmits PAN/CVV over phone, SMS, or radio.
            </p>
          </div>
          
          <nav className="flex flex-wrap gap-6 text-sm">
            <a href="#rail-switcher" className="text-muted-foreground hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#use-cases" className="text-muted-foreground hover:text-primary transition-colors">
              Use Cases
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
            <a href="#developers" className="text-muted-foreground hover:text-primary transition-colors">
              Developers
            </a>
          </nav>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} OfflinePay. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
