import { ArrowRight } from "lucide-react";

const cities = [
  {
    name: "Mumbai",
    properties: "12,500+",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "Bangalore",
    properties: "9,800+",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "Delhi NCR",
    properties: "15,200+",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "Hyderabad",
    properties: "7,300+",
    image: "https://images.unsplash.com/photo-1572638934755-5a6ea5c59c13?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "Pune",
    properties: "6,100+",
    image: "https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=600&auto=format&fit=crop&q=60",
  },
  {
    name: "Chennai",
    properties: "5,400+",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&auto=format&fit=crop&q=60",
  },
];

const CitySection = () => {
  return (
    <section className="py-12 md:py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Explore Properties by City
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Find your perfect home in India's most sought-after cities
          </p>
        </div>

        {/* City Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cities.map((city, index) => (
            <div
              key={city.name}
              className="group relative rounded-xl overflow-hidden cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="aspect-[4/5] relative">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-semibold text-white mb-1">{city.name}</h3>
                  <p className="text-sm text-white/80">{city.properties} properties</p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CitySection;
