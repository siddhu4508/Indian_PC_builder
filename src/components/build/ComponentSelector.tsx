import { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Component, ComponentCategory, PCBuild } from "@/types/component";
import { mockComponents } from "@/data/mockData";
import { Search, X } from "lucide-react";

interface ComponentSelectorProps {
  category: ComponentCategory;
  onSelect: (component: Component) => void;
  onClose: () => void;
  existingComponents: PCBuild['components'];
}

const categoryLabels = {
  cpu: "Processor",
  gpu: "Graphics Card",
  motherboard: "Motherboard",
  memory: "Memory (RAM)",
  storage: "Storage",
  psu: "Power Supply",
  case: "Case",
  cooling: "Cooling",
};

export default function ComponentSelector({ category, onSelect, onClose, existingComponents }: ComponentSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [brandFilter, setBrandFilter] = useState<string>('all');

  const availableComponents = useMemo(() => {
    let filtered = mockComponents.filter(c => c.category === category);

    // Remove already selected components (for single-select categories)
    const singleSelectCategories = ['cpu', 'gpu', 'motherboard', 'psu', 'case'];
    if (singleSelectCategories.includes(category)) {
      const existingComponent = existingComponents[category] as Component;
      if (existingComponent) {
        filtered = filtered.filter(c => c.id !== existingComponent.id);
      }
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Brand filter
    if (brandFilter !== 'all') {
      filtered = filtered.filter(c => c.brand === brandFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          const aPrice = Math.min(...a.prices.map(p => p.price));
          const bPrice = Math.min(...b.prices.map(p => p.price));
          return aPrice - bPrice;
        case 'rating':
          const aRating = a.reviews.reduce((sum, r) => sum + r.rating, 0) / a.reviews.length;
          const bRating = b.reviews.reduce((sum, r) => sum + r.rating, 0) / b.reviews.length;
          return bRating - aRating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [category, searchTerm, sortBy, brandFilter, existingComponents]);

  const availableBrands = useMemo(() => {
    const brands = new Set(mockComponents.filter(c => c.category === category).map(c => c.brand));
    return Array.from(brands).sort();
  }, [category]);

  const getCompatibilityStatus = (component: Component) => {
    const issues: string[] = [];
    const { cpu, motherboard, memory } = existingComponents;

    if (category === 'cpu' && motherboard) {
      if (component.compatibility.socket !== motherboard.compatibility.socket) {
        issues.push(`Socket mismatch: ${component.compatibility.socket} vs ${motherboard.compatibility.socket}`);
      }
    }

    if (category === 'motherboard' && cpu) {
      if (component.compatibility.socket !== cpu.compatibility.socket) {
        issues.push(`Socket mismatch: ${component.compatibility.socket} vs ${cpu.compatibility.socket}`);
      }
    }

    if (category === 'memory' && motherboard) {
      if (component.compatibility.memoryType !== motherboard.compatibility.memoryType) {
        issues.push(`Memory type mismatch: ${component.compatibility.memoryType} vs ${motherboard.compatibility.memoryType}`);
      }
    }

    return issues;
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Select {categoryLabels[category]}</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 py-4 border-b">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search components..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="price">Price</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
            </SelectContent>
          </Select>
          <Select value={brandFilter} onValueChange={setBrandFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {availableBrands.map(brand => (
                <SelectItem key={brand} value={brand}>{brand}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Component List */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-3 p-1">
            {availableComponents.map((component) => {
              const minPrice = Math.min(...component.prices.map(p => p.price));
              const avgRating = component.reviews.reduce((sum, r) => sum + r.rating, 0) / component.reviews.length;
              const compatibilityIssues = getCompatibilityStatus(component);
              const isCompatible = compatibilityIssues.length === 0;

              return (
                <div
                  key={component.id}
                  className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                    isCompatible ? 'hover:bg-muted/50' : 'opacity-60 border-destructive/50'
                  }`}
                  onClick={() => isCompatible && onSelect(component)}
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <img 
                      src={component.image} 
                      alt={component.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold truncate">{component.name}</h3>
                        <Badge variant="secondary">{component.brand}</Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>★ {avgRating.toFixed(1)} ({component.reviews.length})</span>
                        <span>₹{minPrice.toLocaleString()}</span>
                      </div>
                      {!isCompatible && (
                        <div className="mt-2">
                          {compatibilityIssues.map((issue, index) => (
                            <Badge key={index} variant="destructive" className="text-xs mr-1">
                              {issue}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <Button 
                    variant={isCompatible ? "default" : "secondary"} 
                    size="sm"
                    disabled={!isCompatible}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isCompatible) onSelect(component);
                    }}
                  >
                    {isCompatible ? 'Select' : 'Incompatible'}
                  </Button>
                </div>
              );
            })}
          </div>

          {availableComponents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No components found matching your criteria.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}