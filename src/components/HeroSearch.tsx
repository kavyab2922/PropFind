import { Search, MapPin, Home, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const HeroSearch = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'buy' | 'rent'>('buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [budget, setBudget] = useState('any');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (propertyType !== "all") params.set("type", propertyType);
    if (budget !== "any") params.set("budget", budget);
    params.set("listing", activeTab);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="relative hero-bg py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Find Your <span className="text-primary">Dream Home</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Discover thousands of properties for sale and rent across India's top cities
          </p>
        </div>

        {/* Search Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-2xl overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setActiveTab('buy')}
                className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                  activeTab === 'buy' 
                    ? 'text-primary border-b-2 border-primary bg-primary/5' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setActiveTab('rent')}
                className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                  activeTab === 'rent' 
                    ? 'text-primary border-b-2 border-primary bg-primary/5' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Rent
              </button>
            </div>

            {/* Search Form */}
            <div className="p-4 md:p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Location */}
                <div className="md:col-span-2">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      placeholder="Search by city, locality, or project"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="pl-10 h-12 border-border focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <Select value={propertyType} onValueChange={setPropertyType}>
                    <SelectTrigger className="h-12 border-border">
                      <Home className="w-4 h-4 mr-2 text-muted-foreground" />
                      <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">House/Villa</SelectItem>
                      <SelectItem value="plot">Plot/Land</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Budget */}
                <div>
                  <Select value={budget} onValueChange={setBudget}>
                    <SelectTrigger className="h-12 border-border">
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
                </div>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={handleSearch}
                  className="flex-1 h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search Properties
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-8 text-white/90">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold">50K+</div>
              <div className="text-sm text-white/70">Properties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold">100+</div>
              <div className="text-sm text-white/70">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold">10K+</div>
              <div className="text-sm text-white/70">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSearch;
