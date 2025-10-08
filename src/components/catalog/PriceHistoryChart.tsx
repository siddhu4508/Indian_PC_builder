import { PriceHistoryPoint } from "@/types/component";
import { useMemo } from "react";

interface PriceHistoryChartProps {
  data: PriceHistoryPoint[];
}

export default function PriceHistoryChart({ data }: PriceHistoryChartProps) {
  const chartData = useMemo(() => {
    if (!data.length) return { points: [], minPrice: 0, maxPrice: 0, priceRange: 0 };
    
    const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const prices = sortedData.map(d => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice;
    
    const points = sortedData.map((point, index) => ({
      ...point,
      x: (index / (sortedData.length - 1)) * 100,
      y: priceRange > 0 ? ((maxPrice - point.price) / priceRange) * 100 : 50
    }));
    
    return { points, minPrice, maxPrice, priceRange };
  }, [data]);

  if (!data.length) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        No price history data available
      </div>
    );
  }

  const { points, minPrice, maxPrice } = chartData;
  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  const retailerColors = {
    'Amazon.in': '#ff9900',
    'Flipkart': '#047bd6',
    'MDComputers': '#00a651',
    'PrimeABGB': '#e31837'
  };

  return (
    <div className="space-y-4">
      <div className="h-64 relative bg-muted/20 rounded-lg p-4">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
          
          {/* Price line */}
          <path
            d={pathData}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.5"
            vectorEffect="non-scaling-stroke"
          />
          
          {/* Data points */}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="0.8"
              fill={retailerColors[point.retailer as keyof typeof retailerColors] || 'hsl(var(--primary))'}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-muted-foreground py-4">
          <span>₹{maxPrice.toLocaleString()}</span>
          <span>₹{((minPrice + maxPrice) / 2).toLocaleString()}</span>
          <span>₹{minPrice.toLocaleString()}</span>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        {Object.entries(retailerColors).map(([retailer, color]) => (
          <div key={retailer} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: color }}
            />
            <span>{retailer}</span>
          </div>
        ))}
      </div>
      
      {/* Recent price changes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="font-semibold">Current Best</div>
          <div className="text-lg font-bold text-primary">₹{minPrice.toLocaleString()}</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="font-semibold">30-Day High</div>
          <div className="text-lg font-bold">₹{maxPrice.toLocaleString()}</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="font-semibold">Savings</div>
          <div className="text-lg font-bold text-green-600">₹{(maxPrice - minPrice).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}