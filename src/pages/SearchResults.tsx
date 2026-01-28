import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, MapPin, Home, IndianRupee, SlidersHorizontal } from "lucide-react";
import { useState, useEffect } from "react";

const allProperties = [
  {
    id: 1,
    title: "Luxury 3 BHK Apartment in Bandra West",
    location: "Bandra West, Mumbai",
    price: "₹2.5 Cr",
    pricePerSqft: "₹28,500/sq.ft",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,450 sq.ft",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "Apartment",
    city: "mumbai",
  },
  {
    id: 2,
    title: "Modern 2 BHK Flat in Whitefield",
    location: "Whitefield, Bangalore",
    price: "₹85 Lac",
    pricePerSqft: "₹7,200/sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,180 sq.ft",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    isNew: false,
    isVerified: true,
    propertyType: "Apartment",
    city: "bangalore",
  },
  {
    id: 3,
    title: "Spacious 4 BHK Villa in Jubilee Hills",
    location: "Jubilee Hills, Hyderabad",
    price: "₹3.2 Cr",
    pricePerSqft: "₹12,000/sq.ft",
    bedrooms: 4,
    bathrooms: 4,
    area: "2,800 sq.ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: false,
    propertyType: "Villa",
    city: "hyderabad",
  },
  {
    id: 4,
    title: "Premium 3 BHK in Powai",
    location: "Powai, Mumbai",
    price: "₹1.8 Cr",
    pricePerSqft: "₹18,000/sq.ft",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,200 sq.ft",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    isNew: false,
    isVerified: true,
    propertyType: "Apartment",
    city: "mumbai",
  },
  {
    id: 5,
    title: "Elegant 2 BHK in Koramangala",
    location: "Koramangala, Bangalore",
    price: "₹95 Lac",
    pricePerSqft: "₹9,500/sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,000 sq.ft",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "Apartment",
    city: "bangalore",
  },
  {
    id: 6,
    title: "Luxury Villa in Gachibowli",
    location: "Gachibowli, Hyderabad",
    price: "₹4.5 Cr",
    pricePerSqft: "₹15,000/sq.ft",
    bedrooms: 5,
    bathrooms: 5,
    area: "3,500 sq.ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
    isNew: false,
    isVerified: true,
    propertyType: "Villa",
    city: "hyderabad",
  },
  {
    id: 7,
    title: "Cozy 1 BHK in Andheri",
    location: "Andheri East, Mumbai",
    price: "₹45 Lac",
    pricePerSqft: "₹9,000/sq.ft",
    bedrooms: 1,
    bathrooms: 1,
    area: "500 sq.ft",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: false,
    propertyType: "Apartment",
    city: "mumbai",
  },
  {
    id: 8,
    title: "Garden Villa in Electronic City",
    location: "Electronic City, Bangalore",
    price: "₹2.1 Cr",
    pricePerSqft: "₹10,500/sq.ft",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,000 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
    isNew: false,
    isVerified: true,
    propertyType: "Villa",
    city: "bangalore",
  },
  // Commercial Properties
  {
    id: 9,
    title: "Prime Office Space in BKC",
    location: "Bandra Kurla Complex, Mumbai",
    price: "₹8.5 Cr",
    pricePerSqft: "₹32,000/sq.ft",
    bedrooms: 0,
    bathrooms: 4,
    area: "2,650 sq.ft",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "Commercial",
    city: "mumbai",
  },
  {
    id: 10,
    title: "IT Park Office in HITEC City",
    location: "HITEC City, Hyderabad",
    price: "₹3.2 Cr",
    pricePerSqft: "₹14,000/sq.ft",
    bedrooms: 0,
    bathrooms: 2,
    area: "2,285 sq.ft",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
    isNew: false,
    isVerified: true,
    propertyType: "Commercial",
    city: "hyderabad",
  },
  {
    id: 11,
    title: "Retail Shop in MG Road",
    location: "MG Road, Bangalore",
    price: "₹1.8 Cr",
    pricePerSqft: "₹45,000/sq.ft",
    bedrooms: 0,
    bathrooms: 1,
    area: "400 sq.ft",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "Commercial",
    city: "bangalore",
  },
  {
    id: 12,
    title: "Commercial Complex in Andheri",
    location: "Andheri West, Mumbai",
    price: "₹12 Cr",
    pricePerSqft: "₹28,000/sq.ft",
    bedrooms: 0,
    bathrooms: 6,
    area: "4,285 sq.ft",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop",
    isNew: false,
    isVerified: true,
    propertyType: "Commercial",
    city: "mumbai",
  },
  // New Projects
  {
    id: 13,
    title: "Godrej Forest Grove - New Launch",
    location: "Mamurdi, Pune",
    price: "₹75 Lac onwards",
    pricePerSqft: "₹6,500/sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,150 sq.ft",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "NewProject",
    city: "pune",
  },
  {
    id: 14,
    title: "DLF The Arbour - Premium Residences",
    location: "Sector 63, Gurugram",
    price: "₹4.5 Cr onwards",
    pricePerSqft: "₹22,000/sq.ft",
    bedrooms: 4,
    bathrooms: 4,
    area: "2,045 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "NewProject",
    city: "gurugram",
  },
  {
    id: 15,
    title: "Prestige City - Township",
    location: "Sarjapur Road, Bangalore",
    price: "₹1.2 Cr onwards",
    pricePerSqft: "₹8,500/sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    area: "1,410 sq.ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "NewProject",
    city: "bangalore",
  },
  {
    id: 16,
    title: "Lodha World View - Under Construction",
    location: "Lower Parel, Mumbai",
    price: "₹6.8 Cr onwards",
    pricePerSqft: "₹42,000/sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    area: "1,620 sq.ft",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    isNew: true,
    isVerified: true,
    propertyType: "NewProject",
    city: "mumbai",
  },
];
const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [propertyType, setPropertyType] = useState(searchParams.get("type") || "all");
  const [budget, setBudget] = useState(searchParams.get("budget") || "any");
  const [listingType, setListingType] = useState(searchParams.get("listing") || "buy");

  // Sync state with URL params when they change (e.g., from header navigation)
  useEffect(() => {
    setLocation(searchParams.get("location") || "");
    setPropertyType(searchParams.get("type") || "all");
    setBudget(searchParams.get("budget") || "any");
    setListingType(searchParams.get("listing") || "buy");
  }, [searchParams]);

  const filteredProperties = allProperties.filter((property) => {
    const matchesLocation = !location || 
      property.location.toLowerCase().includes(location.toLowerCase()) ||
      property.city.toLowerCase().includes(location.toLowerCase());
    
    let matchesType = propertyType === "all";
    if (!matchesType) {
      if (propertyType === "commercial") {
        matchesType = property.propertyType.toLowerCase() === "commercial";
      } else if (propertyType === "new") {
        matchesType = property.propertyType.toLowerCase() === "newproject";
      } else if (propertyType === "house") {
        matchesType = property.propertyType.toLowerCase() === "villa";
      } else if (propertyType === "apartment") {
        matchesType = property.propertyType.toLowerCase() === "apartment";
      } else {
        matchesType = property.propertyType.toLowerCase() === propertyType.toLowerCase();
      }
    }
    
    return matchesLocation && matchesType;
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (propertyType !== "all") params.set("type", propertyType);
    if (budget !== "any") params.set("budget", budget);
    params.set("listing", listingType);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Search Bar */}
      <section className="bg-card border-b border-border py-4 sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 items-center">
            {/* Listing Type Toggle */}
            <div className="flex border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setListingType("buy")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  listingType === "buy"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted"
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setListingType("rent")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  listingType === "rent"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted"
                }`}
              >
                Rent
              </button>
            </div>

            {/* Location */}
            <div className="relative flex-1 min-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-9 h-10"
              />
            </div>

            {/* Property Type */}
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="w-[150px] h-10">
                <Home className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="house">House/Villa</SelectItem>
                <SelectItem value="plot">Plot/Land</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
              </SelectContent>
            </Select>

            {/* Budget */}
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger className="w-[150px] h-10">
                <IndianRupee className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Budget</SelectItem>
                <SelectItem value="25l">Under ₹25 Lac</SelectItem>
                <SelectItem value="50l">₹25 - 50 Lac</SelectItem>
                <SelectItem value="1cr">₹50 Lac - 1 Cr</SelectItem>
                <SelectItem value="2cr">₹1 - 2 Cr</SelectItem>
                <SelectItem value="above">Above ₹2 Cr</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleSearch} className="h-10">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>

            <Button variant="outline" className="h-10">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Results */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-foreground">
            {filteredProperties.length} Properties Found
            {location && <span className="text-muted-foreground font-normal"> in "{location}"</span>}
          </h1>
          <Select defaultValue="relevance">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Relevance</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏠</div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No properties found</h2>
            <p className="text-muted-foreground">Try adjusting your search criteria</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default SearchResults;
