import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Component, PCBuild, CompatibilityIssue, ComponentCategory } from "@/types/component";
import { mockComponents } from "@/data/mockData";
import { Plus, X, AlertTriangle, CheckCircle, Cpu, Monitor, CircuitBoard, MemoryStick, HardDrive, Zap, Box, Fan } from "lucide-react";
import ComponentSelector from "./ComponentSelector";

interface BuildPlannerProps {
  onBack: () => void;
  initialBuild?: PCBuild | null;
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
  cpu: "Processor",
  gpu: "Graphics Card",
  motherboard: "Motherboard",
  memory: "Memory (RAM)",
  storage: "Storage",
  psu: "Power Supply",
  case: "Case",
  cooling: "Cooling",
};

export default function BuildPlanner({ onBack, initialBuild }: BuildPlannerProps) {
  const [build, setBuild] = useState<PCBuild>(
    initialBuild || {
      id: 'build-1',
      name: 'My PC Build',
      components: {},
      totalPrice: 0,
      compatibilityIssues: [],
      createdAt: new Date().toISOString()
    }
  );
  
  const [showSelector, setShowSelector] = useState<ComponentCategory | null>(null);

  const compatibilityIssues = useMemo(() => {
    const issues: CompatibilityIssue[] = [];
    const { cpu, motherboard, memory, gpu, psu } = build.components;

    // CPU-Motherboard compatibility
    if (cpu && motherboard) {
      if (cpu.compatibility.socket !== motherboard.compatibility.socket) {
        issues.push({
          type: 'error',
          message: `CPU socket ${cpu.compatibility.socket} is not compatible with motherboard socket ${motherboard.compatibility.socket}`,
          components: [cpu.id, motherboard.id],
          suggestions: ['Choose a CPU with the correct socket', 'Choose a motherboard with the correct socket']
        });
      }
    }

    // Memory-Motherboard compatibility
    if (memory && memory.length > 0 && motherboard) {
      const memoryType = memory[0].compatibility.memoryType;
      if (memoryType !== motherboard.compatibility.memoryType) {
        issues.push({
          type: 'error',
          message: `Memory type ${memoryType} is not compatible with motherboard memory type ${motherboard.compatibility.memoryType}`,
          components: [memory[0].id, motherboard.id],
          suggestions: ['Choose compatible memory type']
        });
      }
    }

    // Power supply check
    if (psu && (cpu || gpu)) {
      const totalPowerNeeded = (cpu?.compatibility.powerRequirement || 0) + 
                              (gpu?.compatibility.powerRequirement || 0) + 
                              100; // Base system power
      
      const psuWattage = parseInt(psu.specifications.Wattage || '0');
      if (psuWattage < totalPowerNeeded) {
        issues.push({
          type: 'warning',
          message: `Power supply (${psuWattage}W) may be insufficient for total system power requirement (~${totalPowerNeeded}W)`,
          components: [psu.id, ...(cpu ? [cpu.id] : []), ...(gpu ? [gpu.id] : [])],
          suggestions: ['Consider a higher wattage power supply']
        });
      }
    }

    return issues;
  }, [build.components]);

  const totalPrice = useMemo(() => {
    return Object.values(build.components).flat().reduce((total, component) => {
      if (!component) return total;
      const minPrice = Math.min(...component.prices.map(p => p.price));
      return total + minPrice;
    }, 0);
  }, [build.components]);

  const handleAddComponent = (category: ComponentCategory, component: Component) => {
    setBuild(prev => ({
      ...prev,
      components: {
        ...prev.components,
        [category]: category === 'memory' || category === 'storage' || category === 'cooling'
          ? [...(prev.components[category] || []), component]
          : component
      }
    }));
    setShowSelector(null);
  };

  const handleRemoveComponent = (category: ComponentCategory, componentId?: string) => {
    setBuild(prev => {
      const newComponents = { ...prev.components };
      
      if (category === 'memory' || category === 'storage' || category === 'cooling') {
        const components = newComponents[category] as Component[] || [];
        newComponents[category] = componentId 
          ? components.filter(c => c.id !== componentId)
          : [];
      } else {
        delete newComponents[category];
      }
      
      return {
        ...prev,
        components: newComponents
      };
    });
  };

  const categories: ComponentCategory[] = ['cpu', 'motherboard', 'memory', 'gpu', 'storage', 'psu', 'case', 'cooling'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">PC Build Planner</h1>
          <p className="text-muted-foreground">Create your perfect PC build with automatic compatibility checking</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">₹{totalPrice.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Total Build Cost</div>
        </div>
      </div>

      {/* Compatibility Status */}
      {compatibilityIssues.length > 0 && (
        <div className="space-y-2">
          {compatibilityIssues.map((issue, index) => (
            <Alert key={index} variant={issue.type === 'error' ? 'destructive' : 'default'}>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <div className="font-medium">{issue.message}</div>
                {issue.suggestions && (
                  <ul className="mt-2 text-sm list-disc list-inside">
                    {issue.suggestions.map((suggestion, i) => (
                      <li key={i}>{suggestion}</li>
                    ))}
                  </ul>
                )}
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {compatibilityIssues.length === 0 && Object.keys(build.components).length > 0 && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            All components are compatible! Your build looks good.
          </AlertDescription>
        </Alert>
      )}

      {/* Build Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((category) => {
          const Icon = categoryIcons[category];
          const components = build.components[category];
          const isMultiple = category === 'memory' || category === 'storage' || category === 'cooling';
          
          return (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Icon className="h-5 w-5" />
                  <span>{categoryLabels[category]}</span>
                  {isMultiple && components && Array.isArray(components) && components.length > 0 && (
                    <Badge variant="secondary">{components.length}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!components || (Array.isArray(components) && components.length === 0) ? (
                  <Button
                    variant="outline"
                    className="w-full h-24 border-dashed"
                    onClick={() => setShowSelector(category)}
                  >
                    <Plus className="h-6 w-6 mr-2" />
                    Add {categoryLabels[category]}
                  </Button>
                ) : (
                  <div className="space-y-3">
                    {Array.isArray(components) ? (
                      components.map((component, index) => (
                        <div key={component.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <img src={component.image} alt={component.name} className="w-12 h-12 object-cover rounded" />
                            <div>
                              <div className="font-medium">{component.name}</div>
                              <div className="text-sm text-muted-foreground">
                                ₹{Math.min(...component.prices.map(p => p.price)).toLocaleString()}
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveComponent(category, component.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <img src={components.image} alt={components.name} className="w-12 h-12 object-cover rounded" />
                          <div>
                            <div className="font-medium">{components.name}</div>
                            <div className="text-sm text-muted-foreground">
                              ₹{Math.min(...components.prices.map(p => p.price)).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveComponent(category)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                    
                    {isMultiple && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => setShowSelector(category)}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Another
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Build Summary */}
      {Object.keys(build.components).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Build Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span>Total Components:</span>
                <span>{Object.values(build.components).flat().length}</span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span>Compatibility Issues:</span>
                <span className={compatibilityIssues.length === 0 ? 'text-green-600' : 'text-red-600'}>
                  {compatibilityIssues.length === 0 ? 'None' : compatibilityIssues.length}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between items-center text-xl font-bold">
                <span>Total Price:</span>
                <span className="text-primary">₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex space-x-2">
                <Button className="flex-1" disabled={compatibilityIssues.some(i => i.type === 'error')}>
                  Save Build
                </Button>
                <Button variant="outline" className="flex-1">
                  Share Build
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Component Selector Modal */}
      {showSelector && (
        <ComponentSelector
          category={showSelector}
          onSelect={(component) => handleAddComponent(showSelector, component)}
          onClose={() => setShowSelector(null)}
          existingComponents={build.components}
        />
      )}
    </div>
  );
}