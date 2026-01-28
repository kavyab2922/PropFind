import { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface FloorPlan {
  name: string;
  area: string;
  image: string;
}

interface FloorPlansProps {
  floorPlans: FloorPlan[];
}

const FloorPlans = ({ floorPlans }: FloorPlansProps) => {
  const [selectedPlan, setSelectedPlan] = useState<FloorPlan | null>(null);

  return (
    <>
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="text-xl font-semibold text-foreground mb-6">Floor Plans</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {floorPlans.map((plan, index) => (
            <div 
              key={index}
              className="relative group rounded-lg overflow-hidden border border-border cursor-pointer"
              onClick={() => setSelectedPlan(plan)}
            >
              <div className="aspect-[4/3] bg-secondary">
                <img 
                  src={plan.image} 
                  alt={plan.name}
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity gap-2"
                >
                  <Maximize2 className="w-4 h-4" />
                  View Full
                </Button>
              </div>
              
              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
                <h3 className="font-semibold text-background">{plan.name}</h3>
                <p className="text-sm text-background/80">{plan.area}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="max-w-4xl w-full p-0 bg-foreground border-none">
          <DialogTitle className="sr-only">{selectedPlan?.name} Floor Plan</DialogTitle>
          
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon"
              className="absolute top-4 right-4 z-10 text-background hover:bg-background/10"
              onClick={() => setSelectedPlan(null)}
            >
              <X className="w-6 h-6" />
            </Button>
            
            <div className="p-4">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-background">{selectedPlan?.name}</h3>
                <p className="text-sm text-background/70">{selectedPlan?.area}</p>
              </div>
              
              <div className="rounded-lg overflow-hidden bg-background/10">
                <img 
                  src={selectedPlan?.image} 
                  alt={selectedPlan?.name}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FloorPlans;
