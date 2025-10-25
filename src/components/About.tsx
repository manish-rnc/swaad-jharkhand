import { Utensils, Heart, Award, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Utensils,
    title: 'Authentic Recipes',
    description: 'Traditional Jharkhand cuisine prepared with authentic recipes passed down through generations',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every dish is prepared with care and passion to bring you the best flavors',
  },
  {
    icon: Award,
    title: 'Quality Ingredients',
    description: 'We use only the freshest and finest ingredients to ensure top quality',
  },
  {
    icon: Users,
    title: 'Family Friendly',
    description: 'A warm and welcoming atmosphere perfect for families and friends',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-40"></div>
      <div className="absolute top-0 right-0 w-96 h-96 gradient-primary rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 gradient-accent rounded-full opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4 px-6 py-2 gradient-primary rounded-full">
            <p className="text-sm font-bold text-white">Our Promise</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 gradient-primary bg-clip-text text-transparent">
            Why Choose Us?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            We bring you the <span className="font-bold text-primary">authentic taste</span> of Jharkhand with a modern dining experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-2 border-transparent hover:border-primary bg-card shadow-soft hover:shadow-glow transition-all duration-500 hover:-translate-y-4 animate-slide-up overflow-hidden relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 gradient-primary opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500"></div>
              <CardContent className="p-8 text-center relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-elevated rotate-6 group-hover:rotate-12">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
