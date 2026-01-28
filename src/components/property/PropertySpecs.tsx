import { 
  BedDouble, 
  Bath, 
  Square, 
  Compass, 
  Building, 
  Calendar,
  Sofa,
  Car
} from "lucide-react";

interface PropertySpecsProps {
  property: {
    bedrooms: number;
    bathrooms: number;
    balconies: number;
    area: string;
    carpetArea: string;
    facing: string;
    floor: string;
    ageOfProperty: string;
    furnishing: string;
    parking: string;
    propertyType: string;
  };
}

const PropertySpecs = ({ property }: PropertySpecsProps) => {
  const specs = [
    { icon: BedDouble, label: "Bedrooms", value: `${property.bedrooms} BHK` },
    { icon: Bath, label: "Bathrooms", value: `${property.bathrooms} Baths` },
    { icon: Square, label: "Super Built-up Area", value: property.area },
    { icon: Square, label: "Carpet Area", value: property.carpetArea },
    { icon: Compass, label: "Facing", value: property.facing },
    { icon: Building, label: "Floor", value: property.floor },
    { icon: Calendar, label: "Age of Property", value: property.ageOfProperty },
    { icon: Sofa, label: "Furnishing", value: property.furnishing },
    { icon: Car, label: "Parking", value: property.parking },
    { icon: Building, label: "Property Type", value: property.propertyType },
  ];

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <h2 className="text-xl font-semibold text-foreground mb-6">Property Details</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {specs.map((spec, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <spec.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">{spec.label}</p>
              <p className="text-sm font-semibold text-foreground truncate">{spec.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertySpecs;
