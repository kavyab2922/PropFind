import { Heart, MapPin, BedDouble, Bath, Square, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  id: number;
  title: string;
  location: string;
  price: string;
  pricePerSqft: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  isNew?: boolean;
  isVerified?: boolean;
  propertyType: string;
}

const PropertyCard = ({
  id,
  title,
  location,
  price,
  pricePerSqft,
  bedrooms,
  bathrooms,
  area,
  image,
  isNew,
  isVerified,
  propertyType,
}: PropertyCardProps) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border">
      {/* Image Container */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {isNew && (
            <Badge className="bg-primary text-primary-foreground font-medium">
              New
            </Badge>
          )}
          {isVerified && (
            <Badge variant="secondary" className="bg-success text-success-foreground font-medium gap-1">
              <Check className="w-3 h-3" />
              Verified
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            liked 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-card/90 text-muted-foreground hover:bg-card hover:text-primary'
          }`}
        >
          <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
        </button>

        {/* Property Type Tag */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 bg-foreground/80 text-background text-xs font-medium rounded-full">
            {propertyType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="mb-2">
          <span className="text-xl font-bold text-price">{price}</span>
          <span className="text-sm text-muted-foreground ml-2">{pricePerSqft}</span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-muted-foreground mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm truncate">{location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground pb-4 border-b border-border">
          <div className="flex items-center gap-1">
            <BedDouble className="w-4 h-4" />
            <span>{bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            <span>{bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Square className="w-4 h-4" />
            <span>{area}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button variant="outline" size="sm" className="flex-1 text-foreground border-border hover:bg-secondary">
            Contact
          </Button>
          <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <Link to={`/property/${id}`}>
              View Details
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
