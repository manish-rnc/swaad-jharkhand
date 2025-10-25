import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary/10 to-accent/10 border-t-2 border-primary/20 py-12 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-black gradient-primary bg-clip-text text-transparent mb-3">
              Swaad Jharkhand
            </h3>
            <p className="text-muted-foreground text-lg font-semibold">
              Authentic Jharkhand Cuisine in Ranchi
            </p>
          </div>

          <div className="flex items-center gap-3 text-muted-foreground">
            <span className="text-lg">Made with</span>
            <Heart className="w-6 h-6 text-primary fill-primary animate-pulse" />
            <span className="text-lg font-semibold">for food lovers</span>
          </div>

          <div className="text-center md:text-right text-muted-foreground">
            <p className="font-bold text-lg">© 2025 Swaad Jharkhand</p>
            <p className="text-sm">All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
