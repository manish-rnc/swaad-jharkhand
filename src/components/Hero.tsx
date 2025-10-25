import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-restaurant.jpg';

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 gradient-hero"></div>
        <div className="absolute inset-0 pattern-bg opacity-20"></div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 gradient-primary rounded-full opacity-30 blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-20 w-32 h-32 gradient-accent rounded-full opacity-30 blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="animate-fade-in">
          <div className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <p className="text-sm md:text-base font-semibold">Authentic Jharkhand Cuisine</p>
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="block">Swaad</span>
            <span className="block gradient-primary bg-clip-text text-transparent drop-shadow-2xl">Jharkhand</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-3xl mb-10 max-w-3xl mx-auto font-light leading-relaxed px-4">
            Experience the <span className="font-bold text-secondary">authentic flavors</span> of Jharkhand in the heart of <span className="font-bold text-secondary">Ranchi</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
            <Button
              size="lg"
              onClick={scrollToMenu}
              className="gradient-primary text-white hover:shadow-glow transition-all duration-300 hover:scale-110 text-base sm:text-xl px-8 sm:px-12 py-6 sm:py-7 font-bold rounded-full shadow-elevated w-full sm:w-auto"
            >
              Explore Menu
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-3 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-primary text-base sm:text-xl px-8 sm:px-12 py-6 sm:py-7 font-bold rounded-full transition-all duration-300 hover:scale-110 w-full sm:w-auto"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
