import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Phone, Mail, Star, CheckCircle } from "lucide-react";
import { useState } from "react";

const agentsData = [
  {
    id: 1,
    name: "Rajesh Sharma",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop",
    location: "Mumbai, Maharashtra",
    phone: "+91 98765 43210",
    email: "rajesh.sharma@propfind.com",
    rating: 4.8,
    reviews: 156,
    properties: 45,
    isVerified: true,
    specialization: "Residential",
  },
  {
    id: 2,
    name: "Priya Patel",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
    location: "Bangalore, Karnataka",
    phone: "+91 87654 32109",
    email: "priya.patel@propfind.com",
    rating: 4.9,
    reviews: 203,
    properties: 67,
    isVerified: true,
    specialization: "Commercial",
  },
  {
    id: 3,
    name: "Amit Kumar",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    location: "Delhi NCR",
    phone: "+91 76543 21098",
    email: "amit.kumar@propfind.com",
    rating: 4.7,
    reviews: 89,
    properties: 32,
    isVerified: true,
    specialization: "Luxury",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
    location: "Hyderabad, Telangana",
    phone: "+91 65432 10987",
    email: "sneha.reddy@propfind.com",
    rating: 4.6,
    reviews: 124,
    properties: 51,
    isVerified: true,
    specialization: "Residential",
  },
  {
    id: 5,
    name: "Vikram Singh",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    location: "Pune, Maharashtra",
    phone: "+91 54321 09876",
    email: "vikram.singh@propfind.com",
    rating: 4.5,
    reviews: 78,
    properties: 28,
    isVerified: false,
    specialization: "Commercial",
  },
  {
    id: 6,
    name: "Ananya Gupta",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    location: "Chennai, Tamil Nadu",
    phone: "+91 43210 98765",
    email: "ananya.gupta@propfind.com",
    rating: 4.8,
    reviews: 167,
    properties: 59,
    isVerified: true,
    specialization: "Residential",
  },
];

const Agents = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAgents = agentsData.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Trusted Real Estate Agents
          </h1>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with verified property experts in your city who can help you find your dream home
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, location, or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-base"
            />
          </div>
        </div>
      </section>

      {/* Agents Grid */}
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold text-foreground">
            {filteredAgents.length} Agents Found
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent) => (
            <Card key={agent.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{agent.name}</h3>
                      {agent.isVerified && (
                        <CheckCircle className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-3 h-3" />
                      {agent.location}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {agent.specialization}
                    </Badge>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="font-medium text-foreground">{agent.rating}</span>
                    <span className="text-sm text-muted-foreground">({agent.reviews})</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {agent.properties} Properties
                  </div>
                </div>

                {/* Contact */}
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Phone className="w-4 h-4" />
                    Call
                  </Button>
                  <Button size="sm" className="flex-1 gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">👤</div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No agents found</h2>
            <p className="text-muted-foreground">Try adjusting your search criteria</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Agents;