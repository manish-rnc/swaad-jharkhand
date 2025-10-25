import { Phone, Mail, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: ['+91 1234567890', '+91 0987654321'],
    action: 'tel:+911234567890',
  },
  {
    icon: Clock,
    title: 'Hours',
    details: ['Mon - Sun: 10:00 AM - 10:00 PM', 'Open all days'],
    action: null,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 gradient-accent rounded-full opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4 px-6 py-2 gradient-primary rounded-full">
            <p className="text-sm font-bold text-white">Contact</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="gradient-primary bg-clip-text text-transparent">Get</span> in Touch
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Have questions or want to make a reservation? <span className="font-bold text-primary">We'd love to hear from you!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-16">
          {contactInfo.map((info, index) => (
            <Card
              key={index}
              className="group border-2 border-transparent hover:border-primary bg-card shadow-elevated hover:shadow-glow transition-all duration-500 hover:-translate-y-6 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-10 text-center relative">
                <div className="absolute top-0 right-0 w-24 h-24 gradient-primary opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500"></div>
                <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg rotate-6 group-hover:rotate-12">
                  <info.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-muted-foreground mb-2 text-lg">
                    {detail}
                  </p>
                ))}
                {info.action && (
                  <Button
                    asChild
                    variant="premium"
                    className="mt-6"
                  >
                    <a href={info.action}>Contact Now</a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-none shadow-glow gradient-primary animate-fade-in overflow-hidden relative">
          <div className="absolute inset-0 pattern-bg opacity-20"></div>
          <CardContent className="p-12 md:p-16 text-center relative z-10">
            <h3 className="text-4xl md:text-5xl font-black mb-6 text-white">Ready to Experience Authentic Flavors?</h3>
            <p className="text-white/90 mb-10 max-w-3xl mx-auto text-xl leading-relaxed">
              Visit us today and discover why Swaad Jharkhand is Ranchi's favorite destination for authentic Jharkhand cuisine
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-elevated text-xl px-12 py-7 font-black rounded-full hover:scale-110 transition-all duration-300"
                asChild
              >
                <a href="tel:+911234567890">Call for Reservations</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-3 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-primary text-xl px-12 py-7 font-black rounded-full hover:scale-110 transition-all duration-300"
                onClick={() => {
                  const element = document.getElementById('location');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Location
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
