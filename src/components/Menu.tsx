import { Card, CardContent } from '@/components/ui/card';
import thaliImage from '@/assets/food-thali.jpg';
import biryaniImage from '@/assets/food-biryani.jpg';
import tandooriImage from '@/assets/food-tandoori.jpg';
import sweetsImage from '@/assets/food-sweets.jpg';

const menuItems = [
  {
    name: 'Traditional Thali',
    description: 'Complete meal with dal, rice, roti, vegetables, and curry',
    image: thaliImage,
    price: '₹150',
  },
  {
    name: 'Jharkhand Special Biryani',
    description: 'Aromatic rice with tender meat and authentic spices',
    image: biryaniImage,
    price: '₹180',
  },
  {
    name: 'Tandoori Chicken',
    description: 'Succulent chicken marinated in spices and grilled to perfection',
    image: tandooriImage,
    price: '₹220',
  },
  {
    name: 'Traditional Sweets',
    description: 'Authentic Indian desserts including gulab jamun and jalebi',
    image: sweetsImage,
    price: '₹80',
  },
];

const Menu = () => {
  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4 px-6 py-2 gradient-primary rounded-full">
            <p className="text-sm font-bold text-white">Delicious Menu</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="gradient-primary bg-clip-text text-transparent">Signature</span> Dishes
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Explore our carefully curated menu of authentic Jharkhand delicacies
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {menuItems.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-none shadow-elevated hover:shadow-glow transition-all duration-500 hover:-translate-y-6 animate-scale-in bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 px-4 py-2 gradient-primary rounded-full shadow-lg">
                  <span className="text-white font-black text-lg">{item.price}</span>
                </div>
              </div>
              <CardContent className="p-6 relative">
                {/* <div className="absolute -top-6 left-6 w-12 h-12 gradient-accent rounded-xl rotate-12 opacity-80 shadow-lg"></div> */}
                <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors relative z-10">{item.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    Made fresh daily
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
