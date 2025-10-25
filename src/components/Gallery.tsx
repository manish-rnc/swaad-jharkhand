import { Card } from '@/components/ui/card';
import gallery1 from '@/assets/gallery-1.jpeg';
import gallery2 from '@/assets/gallery-2.jpeg';
import gallery3 from '@/assets/gallery-3.jpeg';

const galleryImages = [
  { src: gallery1 },
  { src: gallery2 },
  { src: gallery3 },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-secondary/10 to-background relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-4 px-6 py-2 gradient-primary rounded-full">
            <p className="text-sm font-bold text-white">Gallery</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="gradient-primary bg-clip-text text-transparent">Our</span> Restaurant
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Take a glimpse into our <span className="font-bold text-primary">warm and welcoming</span> space
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {galleryImages.map((image, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-none shadow-elevated hover:shadow-glow transition-all duration-500 hover:-translate-y-6 animate-scale-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={image.src}
                  className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-2 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  {/* <p className="text-white font-bold text-lg drop-shadow-lg">{image.alt}</p> */}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
