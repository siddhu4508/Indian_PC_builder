import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Component } from "@/types/component";
import { ArrowLeft, Star, TrendingUp, TrendingDown, ExternalLink, ShoppingCart, Bell } from "lucide-react";
import PriceHistoryChart from "./PriceHistoryChart";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ComponentDetailProps {
  component: Component;
  onBack: () => void;
}

export default function ComponentDetail({ component, onBack }: ComponentDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showPriceAlert, setShowPriceAlert] = useState(false);

  const avgRating = component.reviews.reduce((sum, r) => sum + r.rating, 0) / component.reviews.length;
  const bestPrice = Math.min(...component.prices.map(p => p.price + p.shipping));
  const bestPriceRetailer = component.prices.find(p => p.price + p.shipping === bestPrice);

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: component.reviews.filter(r => r.rating === rating).length,
    percentage: (component.reviews.filter(r => r.rating === rating).length / component.reviews.length) * 100
  }));

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Button variant="ghost" size="sm" onClick={onBack} className="p-0 h-auto">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Catalog
        </Button>
        <span>/</span>
        <span className="capitalize">{component.category}</span>
        <span>/</span>
        <span>{component.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img 
              src={component.images[selectedImage]} 
              alt={component.name}
              className="w-full h-full object-cover"
            />
          </div>
          {component.images.length > 1 && (
            <div className="flex space-x-2">
              {component.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="secondary">{component.brand}</Badge>
              <Badge variant="outline" className="capitalize">{component.category}</Badge>
            </div>
            <h1 className="text-3xl font-bold mb-4">{component.name}</h1>
            <p className="text-muted-foreground text-lg">{component.description}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= avgRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold">{avgRating.toFixed(1)}</span>
            <span className="text-muted-foreground">({component.reviews.length} reviews)</span>
          </div>

          {/* Price */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Best Price</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPriceAlert(!showPriceAlert)}
                >
                  <Bell className="h-4 w-4 mr-1" />
                  Price Alert
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-primary">₹{bestPrice.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">
                      at {bestPriceRetailer?.retailer} {bestPriceRetailer?.shipping > 0 && `(+₹${bestPriceRetailer.shipping} shipping)`}
                    </div>
                  </div>
                  <Button size="lg">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Buy Now
                  </Button>
                </div>

                {showPriceAlert && (
                  <Alert>
                    <Bell className="h-4 w-4" />
                    <AlertDescription>
                      Get notified when the price drops below ₹{(bestPrice * 0.9).toLocaleString()}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Key Features */}
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {component.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="prices" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="prices">Prices</TabsTrigger>
          <TabsTrigger value="specs">Specifications</TabsTrigger>
          <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="history">Price History</TabsTrigger>
        </TabsList>

        <TabsContent value="prices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Price Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {component.prices.map((price, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">{price.retailer === 'Amazon.in' ? '🛒' : price.retailer === 'Flipkart' ? '🛍️' : '💻'}</div>
                      <div>
                        <div className="font-semibold">{price.retailer}</div>
                        <div className="text-sm text-muted-foreground">
                          Rating: {price.sellerRating}/5 • {price.availability}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <div className="text-xl font-bold">₹{price.price.toLocaleString()}</div>
                        {price.originalPrice && (
                          <div className="text-sm text-muted-foreground line-through">
                            ₹{price.originalPrice.toLocaleString()}
                          </div>
                        )}
                        {price.discount && (
                          <Badge variant="destructive">{price.discount}% off</Badge>
                        )}
                      </div>
                      {price.shipping > 0 && (
                        <div className="text-sm text-muted-foreground">+₹{price.shipping} shipping</div>
                      )}
                      <Button variant="outline" size="sm" className="mt-2">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Visit Store
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="specs">
          <Card>
            <CardHeader>
              <CardTitle>Technical Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(component.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b">
                    <span className="font-medium">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benchmarks">
          <Card>
            <CardHeader>
              <CardTitle>Performance Benchmarks</CardTitle>
            </CardHeader>
            <CardContent>
              {component.benchmarks && component.benchmarks.length > 0 ? (
                <div className="space-y-6">
                  {component.benchmarks.map((benchmark, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{benchmark.test}</span>
                        <span className="text-lg font-bold">
                          {benchmark.score.toLocaleString()} {benchmark.unit}
                        </span>
                      </div>
                      <Progress value={75} className="h-2" />
                      <div className="text-sm text-muted-foreground">
                        {benchmark.comparison === 'higher-better' ? 'Higher is better' : 'Lower is better'}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No benchmark data available for this component.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews">
          <div className="space-y-6">
            {/* Rating Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">{avgRating.toFixed(1)}</div>
                    <div className="flex justify-center mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-5 w-5 ${
                            star <= avgRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-muted-foreground">{component.reviews.length} reviews</div>
                  </div>
                  <div className="space-y-2">
                    {ratingDistribution.map(({ rating, count, percentage }) => (
                      <div key={rating} className="flex items-center space-x-2">
                        <span className="text-sm w-8">{rating}★</span>
                        <Progress value={percentage} className="flex-1 h-2" />
                        <span className="text-sm text-muted-foreground w-8">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Individual Reviews */}
            <div className="space-y-4">
              {component.reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold">{review.author}</span>
                          {review.verified && (
                            <Badge variant="secondary" className="text-xs">Verified</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <h4 className="font-semibold mb-2">{review.title}</h4>
                    <p className="text-muted-foreground">{review.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Price History</CardTitle>
            </CardHeader>
            <CardContent>
              <PriceHistoryChart data={component.priceHistory} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}