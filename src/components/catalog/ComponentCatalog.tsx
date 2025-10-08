import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Component, ComponentCategory } from "@/types/component";
import { mockComponents } from "@/data/mockData";
import { Cpu, HardDrive, MemoryStick, Zap, Monitor, Fan, Box, CircuitBoard } from "lucide-react";

interface ComponentCatalogProps {
  onComponentSelect: (component: Component) => void;
}

const categoryIcons = {
  cpu: Cpu,
  gpu: Monitor,
  motherboard: CircuitBoard,
  memory: MemoryStick,
  storage: HardDrive,
  psu: Zap,
  case: Box,
  cooling: Fan,
};

const categoryLabels = {
  cpu: "Processors",
  gpu: "Graphics Cards",
  motherboard: "Motherboards",
  memory: "Memory (RAM)",
  storage: "Storage",
  psu: "Power Supplies",
  case: "Cases",
  cooling: "Cooling",
};

export default function ComponentCatalog({ onComponentSelect }: ComponentCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [brandFilter, setBrandFilter] = useState<string>('all');

  const filteredComponents = useMemo(() => {
    let filtered = mockComponents;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(c => c.category === selectedCategory);
    }

    // Price filter
    filtered = filtered.filter(c => {
      const minPrice = Math.min(...c.prices.map(p => p.price));
      return minPrice >= priceRange[0] && minPrice <= priceRange[1];
    });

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
  }, [selectedCategory, sortBy, priceRange, brandFilter]);

  const availableBrands = useMemo(() => {
    const brands = new Set(mockComponents.map(c => c.brand));
    return Array.from(brands).sort();
  }, []);

  const categories: (ComponentCategory | 'all')[] = ['all', 'cpu', 'gpu', 'motherboard', 'memory', 'storage', 'psu', 'case', 'cooling'];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center py-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
        <h1 className="text-4xl font-bold mb-4">Build Your Dream PC</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Compare prices from top Indian retailers and find the perfect components for your build
        </p>
      </div>

      {/* Category Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-3">
        {categories.map((category) => {
          const Icon = category === 'all' ? Box : categoryIcons[category as ComponentCategory];
          const label = category === 'all' ? 'All Components' : categoryLabels[category as ComponentCategory];
          
          return (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className="flex flex-col items-center p-4 h-auto space-y-2"
              onClick={() => setSelectedCategory(category)}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs text-center">{label}</span>
            </Button>
          );
        })}
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Sort By</label>
              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Brand</label>
              <Select value={brandFilter} onValueChange={setBrandFilter}>
                <SelectTrigger>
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

            <div className="md:col-span-2">
              <label className="text-sm font-medium mb-2 block">
                Price Range: ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
              </label>
              <Slider
                value={priceRange}
                onValueChange={(value: [number, number]) => setPriceRange(value)}
                max={100000}
                min={0}
                step={1000}
                className="mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">
          {selectedCategory === 'all' ? 'All Components' : categoryLabels[selectedCategory as ComponentCategory]}
        </h2>
        <span className="text-muted-foreground">
          {filteredComponents.length} components found
        </span>
      </div>

      {/* Component Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComponents.map((component) => {
          const minPrice = Math.min(...component.prices.map(p => p.price));
          const avgRating = component.reviews.reduce((sum, r) => sum + r.rating, 0) / component.reviews.length;
          
          return (
            <Card 
              key={component.id} 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onComponentSelect(component)}
            >
              <CardHeader className="pb-3">
                <div className="aspect-square bg-muted rounded-lg mb-3 overflow-hidden">
                  <img 
                    src={component.image} 
                    alt={component.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="text-lg line-clamp-2">{component.name}</CardTitle>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{component.brand}</Badge>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">★</span>
                    <span className="text-sm font-medium">{avgRating.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">({component.reviews.length})</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">₹{minPrice.toLocaleString()}</span>
                    <span className="text-sm text-muted-foreground">Best Price</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    From {component.prices.length} retailers
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredComponents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No components found matching your criteria.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSelectedCategory('all');
              setBrandFilter('all');
              setPriceRange([0, 100000]);
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}