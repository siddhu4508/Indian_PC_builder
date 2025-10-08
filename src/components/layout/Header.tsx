import { Button } from "@/components/ui/button";
import { ArrowLeft, Cpu, Search, Menu, User, Users, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

interface HeaderProps {
  onStartBuild: () => void;
  onBackToCatalog: () => void;
  onViewCommunity: () => void;
  onViewProfile: () => void;
  onAuthRequired: () => boolean;
  currentView: 'catalog' | 'detail' | 'build' | 'community' | 'profile';
  user: User | null;
}

export default function Header({ 
  onStartBuild, 
  onBackToCatalog, 
  onViewCommunity,
  onViewProfile,
  onAuthRequired,
  currentView, 
  user 
}: HeaderProps) {
  const handleBuildClick = () => {
    if (onAuthRequired()) {
      onStartBuild();
    }
  };

  const handleCommunityClick = () => {
    onViewCommunity();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-6">
            {currentView !== 'catalog' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackToCatalog}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            )}
            
            <div className="flex items-center space-x-2 cursor-pointer" onClick={onBackToCatalog}>
              <Cpu className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-primary">PCBuilder</h1>
                <span className="text-xs text-muted-foreground">India</span>
              </div>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search components..."
                className="pl-10 w-full"
              />
            </div>
          </div>

          {/* Navigation & User Actions */}
          <div className="flex items-center space-x-2">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              <Button
                variant={currentView === 'community' ? 'default' : 'ghost'}
                onClick={handleCommunityClick}
                className="flex items-center space-x-2"
              >
                <Users className="h-4 w-4" />
                <span>Community</span>
              </Button>
              
              <Button
                onClick={handleBuildClick}
                variant={currentView === 'build' ? 'default' : 'outline'}
              >
                Build PC
              </Button>
            </div>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{user.name}</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onViewProfile}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                    <Badge variant="secondary" className="ml-auto">3</Badge>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => {/* logout handled in profile */}}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={onViewProfile} variant="outline">
                Login
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4 mt-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search components..."
                      className="pl-10 w-full"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleCommunityClick} 
                    variant={currentView === 'community' ? 'default' : 'outline'}
                    className="w-full justify-start"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Community
                  </Button>
                  
                  <Button onClick={handleBuildClick} className="w-full">
                    Build PC
                  </Button>
                  
                  {!user && (
                    <Button onClick={onViewProfile} variant="outline" className="w-full">
                      Login / Register
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}