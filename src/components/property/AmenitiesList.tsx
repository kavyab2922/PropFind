import { 
  Waves, 
  Dumbbell, 
  Home, 
  Baby, 
  Footprints, 
  Shield, 
  Zap, 
  ArrowUpSquare,
  Phone,
  Flame,
  Droplets,
  Trees,
  Gamepad2,
  PartyPopper,
  Car,
  Video,
  Check
} from "lucide-react";

interface AmenitiesListProps {
  amenities: string[];
}

const amenityIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Swimming Pool": Waves,
  "Gymnasium": Dumbbell,
  "Clubhouse": Home,
  "Children's Play Area": Baby,
  "Jogging Track": Footprints,
  "24/7 Security": Shield,
  "Power Backup": Zap,
  "Lift": ArrowUpSquare,
  "Intercom": Phone,
  "Fire Safety": Flame,
  "Rainwater Harvesting": Droplets,
  "Garden": Trees,
  "Indoor Games": Gamepad2,
  "Party Hall": PartyPopper,
  "Visitor Parking": Car,
  "CCTV": Video,
};

const AmenitiesList = ({ amenities }: AmenitiesListProps) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <h2 className="text-xl font-semibold text-foreground mb-6">Amenities</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {amenities.map((amenity, index) => {
          const Icon = amenityIcons[amenity] || Check;
          
          return (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm text-foreground">{amenity}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AmenitiesList;
