import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Luxury 3BHK Apartment in Bandra West",
    location: "Bandra West, Mumbai",
    price: "₹2.5 Cr",
    pricePerSqft: "₹32,000/sq.ft",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,250 sq.ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=60",
    isNew: true,
    isVerified: true,
    propertyType: "Apartment",
  },
  {
    id: 2,
    title: "Modern Villa with Private Garden",
    location: "Whitefield, Bangalore",
    price: "₹1.8 Cr",
    pricePerSqft: "₹15,000/sq.ft",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,400 sq.ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60",
    isVerified: true,
    propertyType: "Villa",
  },
  {
    id: 3,
    title: "Spacious 2BHK Near Metro Station",
    location: "Noida Sector 75, Delhi NCR",
    price: "₹85 Lac",
    pricePerSqft: "₹8,500/sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,000 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60",
    isNew: true,
    propertyType: "Apartment",
  },
  {
    id: 4,
    title: "Premium Penthouse with City View",
    location: "Jubilee Hills, Hyderabad",
    price: "₹3.2 Cr",
    pricePerSqft: "₹25,000/sq.ft",
    bedrooms: 4,
    bathrooms: 4,
    area: "2,800 sq.ft",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&auto=format&fit=crop&q=60",
    isVerified: true,
    propertyType: "Penthouse",
  },
  {
    id: 5,
    title: "Cozy 1BHK Studio Apartment",
    location: "Koramangala, Bangalore",
    price: "₹45 Lac",
    pricePerSqft: "₹12,000/sq.ft",
    bedrooms: 1,
    bathrooms: 1,
    area: "550 sq.ft",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&auto=format&fit=crop&q=60",
    propertyType: "Studio",
  },
  {
    id: 6,
    title: "Sea-Facing 3BHK Luxury Flat",
    location: "Marine Drive, Mumbai",
    price: "₹5.5 Cr",
    pricePerSqft: "₹45,000/sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    area: "1,800 sq.ft",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&auto=format&fit=crop&q=60",
    isNew: true,
    isVerified: true,
    propertyType: "Apartment",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Featured Properties
            </h2>
            <p className="text-muted-foreground">
              Handpicked properties just for you
            </p>
          </div>
          <Button variant="ghost" className="mt-4 md:mt-0 text-primary hover:text-primary/90 hover:bg-primary/5 group">
            View All Properties
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <div 
              key={property.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
