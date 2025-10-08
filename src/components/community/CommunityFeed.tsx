import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "../auth/AuthProvider";
import { PCBuild } from "@/types/component";
import { Heart, MessageCircle, Share2, Eye, Calendar, Cpu } from "lucide-react";

interface CommunityFeedProps {
  onViewBuild: (build: PCBuild) => void;
}

interface CommunityPost {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
  build: PCBuild;
  description: string;
  likes: number;
  comments: number;
  views: number;
  createdAt: string;
  isLiked: boolean;
}

const mockPosts: CommunityPost[] = [
  {
    id: "1",
    user: {
      id: "user1",
      name: "Rahul Sharma",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul"
    },
    build: {
      id: "build1",
      name: "Gaming Beast 2024",
      components: {},
      totalPrice: 125000,
      compatibilityIssues: [],
      createdAt: "2024-01-15T10:30:00Z"
    },
    description: "Finally completed my dream gaming build! RTX 4070 Super + Ryzen 7 7700X. Perfect for 1440p gaming at high settings. What do you guys think?",
    likes: 24,
    comments: 8,
    views: 156,
    createdAt: "2024-01-15T10:30:00Z",
    isLiked: false
  },
  {
    id: "2",
    user: {
      id: "user2",
      name: "Priya Patel",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya"
    },
    build: {
      id: "build2",
      name: "Budget Workstation",
      components: {},
      totalPrice: 65000,
      compatibilityIssues: [],
      createdAt: "2024-01-14T15:20:00Z"
    },
    description: "Built this for video editing and 3D work. Great performance for the price! Used mostly AMD components to keep costs down.",
    likes: 18,
    comments: 12,
    views: 89,
    createdAt: "2024-01-14T15:20:00Z",
    isLiked: true
  }
];

export default function CommunityFeed({ onViewBuild }: CommunityFeedProps) {
  const { user } = useAuth();
  const [posts, setPosts] = useState(mockPosts);
  const [activeTab, setActiveTab] = useState("trending");

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            isLiked: !post.isLiked 
          }
        : post
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold mb-2">Community Builds</h1>
        <p className="text-muted-foreground">
          Discover amazing PC builds from the community and share your own creations
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="trending">🔥 Trending</TabsTrigger>
          <TabsTrigger value="recent">⏰ Recent</TabsTrigger>
          <TabsTrigger value="following">👥 Following</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6 mt-6">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={post.user.avatar} />
                      <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{post.user.name}</p>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(post.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Follow
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Build Info */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Cpu className="h-5 w-5 text-primary" />
                      <h3 className="font-bold text-lg">{post.build.name}</h3>
                    </div>
                    <Badge variant="secondary" className="text-lg font-bold">
                      ₹{post.build.totalPrice.toLocaleString()}
                    </Badge>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onViewBuild(post.build)}
                  >
                    View Full Build
                  </Button>
                </div>

                {/* Post Description */}
                <p className="text-muted-foreground">{post.description}</p>

                <Separator />

                {/* Engagement Stats */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(post.id)}
                      className={post.isLiked ? "text-red-500" : ""}
                    >
                      <Heart className={`h-4 w-4 mr-1 ${post.isLiked ? "fill-current" : ""}`} />
                      {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {post.comments}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Eye className="h-4 w-4 mr-1" />
                    {post.views} views
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Share Your Build CTA */}
      {user && (
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold">Share Your Build</h3>
              <p className="text-muted-foreground">
                Show off your latest PC build to the community and get feedback from fellow builders
              </p>
              <Button size="lg">
                Share Build
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}