import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Grid3X3, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface ImageGalleryProps {
  images: string[];
  title: string;
}

const ImageGallery = ({ images, title }: ImageGalleryProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showGrid, setShowGrid] = useState(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setShowGrid(false);
    setIsOpen(true);
  };

  return (
    <>
      {/* Gallery Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-4 gap-2 md:gap-3 h-[300px] md:h-[450px] rounded-xl overflow-hidden">
          {/* Main Image */}
          <div 
            className="col-span-4 md:col-span-2 row-span-2 relative cursor-pointer group"
            onClick={() => openLightbox(0)}
          >
            <img 
              src={images[0]} 
              alt={`${title} - Main`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
            <Button 
              variant="secondary" 
              size="sm" 
              className="absolute bottom-3 left-3 gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Expand className="w-4 h-4" />
              View
            </Button>
          </div>

          {/* Thumbnail Images */}
          {images.slice(1, 5).map((image, index) => (
            <div 
              key={index}
              className="hidden md:block relative cursor-pointer group"
              onClick={() => openLightbox(index + 1)}
            >
              <img 
                src={image} 
                alt={`${title} - ${index + 2}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
              
              {/* Show All Photos Overlay on last visible image */}
              {index === 3 && images.length > 5 && (
                <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                  <div className="text-center text-background">
                    <Grid3X3 className="w-6 h-6 mx-auto mb-1" />
                    <span className="text-sm font-medium">+{images.length - 5} photos</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <Button 
          variant="outline" 
          className="w-full mt-3 md:hidden gap-2"
          onClick={() => { setShowGrid(true); setIsOpen(true); }}
        >
          <Grid3X3 className="w-4 h-4" />
          View all {images.length} photos
        </Button>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-6xl w-full h-[90vh] p-0 bg-foreground border-none">
          <DialogTitle className="sr-only">{title} - Image Gallery</DialogTitle>
          
          {showGrid ? (
            /* Grid View */
            <div className="h-full overflow-y-auto p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-background">All Photos ({images.length})</h3>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-background hover:bg-background/10"
                  onClick={() => setShowGrid(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {images.map((image, index) => (
                  <div 
                    key={index}
                    className="aspect-[4/3] cursor-pointer rounded-lg overflow-hidden"
                    onClick={() => { setCurrentIndex(index); setShowGrid(false); }}
                  >
                    <img 
                      src={image} 
                      alt={`${title} - ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Carousel View */
            <div className="relative h-full flex items-center justify-center">
              {/* Close Button */}
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute top-4 right-4 z-10 text-background hover:bg-background/10"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Grid Toggle */}
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute top-4 left-4 z-10 text-background hover:bg-background/10"
                onClick={() => setShowGrid(true)}
              >
                <Grid3X3 className="w-5 h-5" />
              </Button>

              {/* Navigation Arrows */}
              <Button 
                variant="ghost" 
                size="icon"
                className="absolute left-4 z-10 text-background hover:bg-background/10 w-12 h-12"
                onClick={prevImage}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <Button 
                variant="ghost" 
                size="icon"
                className="absolute right-4 z-10 text-background hover:bg-background/10 w-12 h-12"
                onClick={nextImage}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>

              {/* Main Image */}
              <img 
                src={images[currentIndex]} 
                alt={`${title} - ${currentIndex + 1}`}
                className="max-h-[80vh] max-w-full object-contain"
              />

              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-background/20 rounded-full">
                <span className="text-background text-sm font-medium">
                  {currentIndex + 1} / {images.length}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ImageGallery;
