import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageGallery from "@/components/property/ImageGallery";
import PropertySpecs from "@/components/property/PropertySpecs";
import AmenitiesList from "@/components/property/AmenitiesList";
import FloorPlans from "@/components/property/FloorPlans";
import ContactForm from "@/components/property/ContactForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  MapPin, 
  Check,
  Phone,
  Building2
} from "lucide-react";

// Mock property data - in real app, fetch from API
const propertyData = {
  id: "1",
  title: "Luxury 3BHK Apartment in Bandra West",
  location: "Bandra West, Mumbai, Maharashtra",
  address: "123, Ocean View Apartments, Hill Road, Bandra West, Mumbai - 400050",
  price: "₹2.5 Cr",
  pricePerSqft: "₹32,000/sq.ft",
  emi: "₹1.25 Lac/month",
  bedrooms: 3,
  bathrooms: 2,
  balconies: 2,
  area: "1,250 sq.ft",
  carpetArea: "1,050 sq.ft",
  propertyType: "Apartment",
  status: "Ready to Move",
  facing: "East",
  floor: "12th of 20 floors",
  ageOfProperty: "New Construction",
  furnishing: "Semi-Furnished",
  parking: "2 Covered",
  isNew: true,
  isVerified: true,
  description: `This stunning 3BHK apartment offers a perfect blend of luxury and comfort in the heart of Bandra West. With breathtaking sea views and premium finishes throughout, this property is ideal for families seeking an upscale lifestyle.

The apartment features spacious living areas, modern kitchen with modular fittings, and well-ventilated bedrooms with attached bathrooms. The master bedroom includes a walk-in closet and an en-suite bathroom with premium fixtures.

Located in a well-maintained society with 24/7 security, this property offers excellent connectivity to major business hubs, schools, hospitals, and entertainment zones.`,
  images: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
  ],
  amenities: [
    "Swimming Pool", "Gymnasium", "Clubhouse", "Children's Play Area",
    "Jogging Track", "24/7 Security", "Power Backup", "Lift",
    "Intercom", "Fire Safety", "Rainwater Harvesting", "Garden",
    "Indoor Games", "Party Hall", "Visitor Parking", "CCTV"
  ],
  floorPlans: [
    {
      name: "3BHK - Type A",
      area: "1,250 sq.ft",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60"
    },
    {
      name: "3BHK - Type B",
      area: "1,350 sq.ft",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60"
    }
  ],
  agent: {
    name: "Rahul Sharma",
    company: "PropFind Realty",
    phone: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=60"
  }
};

const PropertyDetails = () => {
  const { id } = useParams();
  const [liked, setLiked] = useState(false);
  
  // In real app, fetch property based on id
  const property = propertyData;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-12">
        {/* Breadcrumb */}
        <div className="bg-secondary border-b border-border">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <span className="text-muted-foreground">/</span>
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                Mumbai
              </Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground font-medium truncate">{property.title}</span>
            </div>
          </div>
        </div>

        {/* Back Button & Actions */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" />
                Back to listings
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className={`gap-2 ${liked ? 'text-primary border-primary' : ''}`}
                onClick={() => setLiked(!liked)}
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                Save
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <ImageGallery images={property.images} title={property.title} />

        {/* Main Content */}
        <div className="container mx-auto px-4 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Property Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title & Price */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {property.isNew && (
                    <Badge className="bg-primary text-primary-foreground">New</Badge>
                  )}
                  {property.isVerified && (
                    <Badge variant="secondary" className="bg-success text-success-foreground gap-1">
                      <Check className="w-3 h-3" />
                      Verified
                    </Badge>
                  )}
                  <Badge variant="outline">{property.status}</Badge>
                </div>
                
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {property.title}
                </h1>
                
                <div className="flex items-center gap-1 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>{property.address}</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="text-3xl font-bold text-price">{property.price}</span>
                  <span className="text-muted-foreground">{property.pricePerSqft}</span>
                  <span className="text-sm text-muted-foreground">EMI starts at {property.emi}</span>
                </div>
              </div>

              {/* Property Specifications */}
              <PropertySpecs property={property} />

              {/* Description */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h2 className="text-xl font-semibold text-foreground mb-4">About this property</h2>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Amenities */}
              <AmenitiesList amenities={property.amenities} />

              {/* Floor Plans */}
              <FloorPlans floorPlans={property.floorPlans} />
            </div>

            {/* Right Column - Contact & Agent */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Agent Card */}
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={property.agent.image} 
                      alt={property.agent.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">{property.agent.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Building2 className="w-3 h-3" />
                        {property.agent.company}
                      </div>
                    </div>
                  </div>
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground mb-3">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Available 9 AM - 9 PM
                  </p>
                </div>

                {/* Contact Form */}
                <ContactForm propertyTitle={property.title} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetails;
