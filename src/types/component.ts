export interface Component {
  id: string;
  name: string;
  category: ComponentCategory;
  brand: string;
  model: string;
  image: string;
  images: string[];
  specifications: Record<string, string>;
  benchmarks?: BenchmarkData[];
  reviews: Review[];
  prices: PriceData[];
  priceHistory: PriceHistoryPoint[];
  compatibility: CompatibilityInfo;
  description: string;
  features: string[];
}

export interface PriceData {
  retailer: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  shipping: number;
  availability: 'in-stock' | 'out-of-stock' | 'limited';
  sellerRating: number;
  url: string;
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
  retailer: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
}

export interface BenchmarkData {
  test: string;
  score: number;
  unit: string;
  comparison?: 'higher-better' | 'lower-better';
}

export interface CompatibilityInfo {
  socket?: string;
  chipset?: string[];
  memoryType?: string;
  powerRequirement?: number;
  formFactor?: string;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
}

export type ComponentCategory = 
  | 'cpu' 
  | 'gpu' 
  | 'motherboard' 
  | 'memory' 
  | 'storage' 
  | 'psu' 
  | 'case' 
  | 'cooling';

export interface PCBuild {
  id: string;
  name: string;
  components: {
    cpu?: Component;
    gpu?: Component;
    motherboard?: Component;
    memory?: Component[];
    storage?: Component[];
    psu?: Component;
    case?: Component;
    cooling?: Component[];
  };
  totalPrice: number;
  compatibilityIssues: CompatibilityIssue[];
  createdAt: string;
}

export interface CompatibilityIssue {
  type: 'error' | 'warning';
  message: string;
  components: string[];
  suggestions?: string[];
}