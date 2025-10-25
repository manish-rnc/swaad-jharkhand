import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Location = () => {
  return (
    <section id="location" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-30"></div>
      <div className="absolute top-0 left-0 w-96 h-96 gradient-primary rounded-full opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4 px-6 py-2 gradient-primary rounded-full">
            <p className="text-sm font-bold text-white">Location</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 gradient-primary bg-clip-text text-transparent">
            Find Us
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Visit us in the <span className="font-bold text-primary">heart of Ranchi</span>, Jharkhand
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <Card className="shadow-elevated border-2 border-primary/20 hover:border-primary hover:shadow-glow transition-all duration-300 animate-slide-up">
            <CardContent className="p-10">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg rotate-6">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black mb-3 gradient-primary bg-clip-text text-transparent">Our Location</h3>
                  <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                    <span className="font-bold text-foreground">Swaad Jharkhand</span><br />
                    Ring Road, Futkaltoli, Tilta<br />
                    Ranchi, Jharkhand 835222<br />
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-primary/20">
                  <h4 className="font-black text-lg mb-3 text-primary">Opening Hours</h4>
                  <p className="text-foreground font-semibold">Monday - Sunday</p>
                  <p className="text-lg font-bold text-accent">10:00 AM - 10:00 PM</p>
                </div>

                {/* <div className="p-6 bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl border border-accent/20">
                  <h4 className="font-black text-lg mb-3 text-accent">Getting Here</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Easily accessible by local transport. Ample parking available for our guests.
                  </p>
                </div> */}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elevated border-2 border-accent/20 hover:border-accent hover:shadow-glow transition-all duration-300 overflow-hidden animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="aspect-video relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d228.85617735358065!2d85.23614265471542!3d23.39910980109853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1761412847925!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant Location Map"
                className="rounded-lg"
              ></iframe>
              <div className="absolute top-4 left-4 px-4 py-2 gradient-accent rounded-full shadow-lg">
                <p className="text-white font-bold text-sm">Ranchi, Jharkhand</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Location;
