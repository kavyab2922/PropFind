import { Building2, Heart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (listing: string, type?: string) => {
    const params = new URLSearchParams();
    params.set("listing", listing);
    if (type) params.set("type", type);
    navigate(`/search?${params.toString()}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">PropFind</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => handleNavClick('buy')} 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Buy
            </button>
            <button 
              onClick={() => handleNavClick('rent')} 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Rent
            </button>
            <button 
              onClick={() => handleNavClick('buy', 'new')} 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              New Projects
            </button>
            <button 
              onClick={() => handleNavClick('buy', 'commercial')} 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Commercial
            </button>
            <Link 
              to="/agents" 
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Agents
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 text-foreground">
              <User className="w-4 h-4" />
              Login
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Post Property
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-3">
              <button 
                onClick={() => handleNavClick('buy')} 
                className="text-sm font-medium text-foreground hover:text-primary py-2 text-left"
              >
                Buy
              </button>
              <button 
                onClick={() => handleNavClick('rent')} 
                className="text-sm font-medium text-foreground hover:text-primary py-2 text-left"
              >
                Rent
              </button>
              <button 
                onClick={() => handleNavClick('buy', 'new')} 
                className="text-sm font-medium text-foreground hover:text-primary py-2 text-left"
              >
                New Projects
              </button>
              <button 
                onClick={() => handleNavClick('buy', 'commercial')} 
                className="text-sm font-medium text-foreground hover:text-primary py-2 text-left"
              >
                Commercial
              </button>
              <Link 
                to="/agents" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2"
              >
                Agents
              </Link>
              <div className="flex gap-3 pt-3 border-t border-border">
                <Button variant="outline" size="sm" className="flex-1">Login</Button>
                <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">Post Property</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
