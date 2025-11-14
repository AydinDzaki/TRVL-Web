import { useState } from "react";
import { MapPin, Search, Heart, Menu, Home, Map, LogOut, User, Grid } from "./components/icons";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { DestinationCard, Destination } from "./components/destination-card";
import { SearchFilter } from "./components/search-filter";
import { MapView } from "./components/map-view";
import { DestinationDetail } from "./components/destination-detail";
import { Auth } from "./components/auth";
import { mockDestinations, mockReviews, availableTags, availableLocations } from "./data/mock-data";
import { Review } from "./components/review-section";

type View = "home" | "destination-detail" | "favorites";

interface User {
  id: string;
  name: string;
  email: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>("");
  const [selectedMapDestination, setSelectedMapDestination] = useState<string>("");
  const [likedDestinations, setLikedDestinations] = useState<Set<string>>(new Set());
  const [reviews, setReviews] = useState<{ [key: string]: Review[] }>(mockReviews);

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("grid");

  // Filter destinations based on search criteria
  const filteredDestinations = mockDestinations.filter((destination) => {
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "all" || destination.type === selectedType;
    const matchesLocation = selectedLocation === "all" || destination.location === selectedLocation;
    const matchesTags = selectedTags.length === 0 || 
                       selectedTags.some(tag => destination.tags.includes(tag));
    
    return matchesSearch && matchesType && matchesLocation && matchesTags;
  });

  const handleLike = (destinationId: string) => {
    const newLiked = new Set(likedDestinations);
    if (newLiked.has(destinationId)) {
      newLiked.delete(destinationId);
    } else {
      newLiked.add(destinationId);
    }
    setLikedDestinations(newLiked);
  };

  const handleViewDetails = (destinationId: string) => {
    setSelectedDestinationId(destinationId);
    setCurrentView("destination-detail");
  };

  const handleAddReview = (rating: number, comment: string) => {
    const newReview: Review = {
      id: `r${Date.now()}`,
      userName: "Anonymous User",
      rating,
      comment,
      date: new Date().toISOString(),
      helpful: 0,
      isHelpful: false
    };

    setReviews(prev => ({
      ...prev,
      [selectedDestinationId]: [newReview, ...(prev[selectedDestinationId] || [])]
    }));
  };

  const handleMarkHelpful = (reviewId: string) => {
    setReviews(prev => {
      const destinationReviews = prev[selectedDestinationId] || [];
      const updatedReviews = destinationReviews.map(review => {
        if (review.id === reviewId) {
          return {
            ...review,
            helpful: review.isHelpful ? review.helpful - 1 : review.helpful + 1,
            isHelpful: !review.isHelpful
          };
        }
        return review;
      });
      
      return {
        ...prev,
        [selectedDestinationId]: updatedReviews
      };
    });
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleViewFullMap = (destination: Destination) => {
    setSelectedMapDestination(destination.id);
    setActiveTab("map");
  };

  // Authentication handlers
  const handleLogin = async (email: string, password: string) => {
    setAuthLoading(true);
    setAuthError("");
    
    // Simulate API call
    setTimeout(() => {
      // Demo: Accept any email/password
      if (email && password) {
        const user: User = {
          id: "demo-user-1",
          name: email.split("@")[0] || "Demo User",
          email: email
        };
        setCurrentUser(user);
        setIsAuthenticated(true);
        setAuthError("");
      } else {
        setAuthError("Please enter both email and password");
      }
      setAuthLoading(false);
    }, 1000);
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    setAuthLoading(true);
    setAuthError("");
    
    // Simulate API call
    setTimeout(() => {
      // Demo: Accept any valid data
      if (name && email && password) {
        const user: User = {
          id: `demo-user-${Date.now()}`,
          name: name,
          email: email
        };
        setCurrentUser(user);
        setIsAuthenticated(true);
        setAuthError("");
      } else {
        setAuthError("Please fill in all fields");
      }
      setAuthLoading(false);
    }, 1200);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentView("home");
    setSelectedDestinationId("");
  };

  const handleFavoritesClick = () => {
    setCurrentView("favorites");
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setSelectedDestinationId("");
  };

  const selectedDestination = mockDestinations.find(d => d.id === selectedDestinationId);

  // Show auth screen if not authenticated
  if (!isAuthenticated) {
    return (
      <Auth
        onLogin={handleLogin}
        onSignup={handleSignup}
        isLoading={authLoading}
        error={authError}
      />
    );
  }

  if (currentView === "destination-detail" && selectedDestination) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <DestinationDetail
            destination={selectedDestination}
            reviews={reviews[selectedDestinationId] || []}
            onBack={handleBackToHome}
            onLike={handleLike}
            onAddReview={handleAddReview}
            onMarkHelpful={handleMarkHelpful}
            isLiked={likedDestinations.has(selectedDestinationId)}
          />
        </div>
      </div>
    );
  }

  if (currentView === "favorites") {
    const favoriteDestinations = mockDestinations.filter(destination => 
      likedDestinations.has(destination.id)
    );

    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card sticky top-0 z-50">
          <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                <h1 className="text-lg sm:text-xl">TourExplorer</h1>
                <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs">Beta</Badge>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleFavoritesClick}
                  className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3 bg-accent text-accent-foreground"
                  title="View Favorites"
                >
                  <Heart className={`h-3 w-3 sm:h-4 sm:w-4 ${likedDestinations.size > 0 ? "fill-current text-red-500" : ""}`} />
                  <span className="hidden xs:inline">{likedDestinations.size}</span>
                  <span className="hidden sm:inline">liked</span>
                </Button>
                <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <User className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Welcome, {currentUser?.name}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 sm:h-9 sm:w-9"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Favorites Content */}
        <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <div className="space-y-4 sm:space-y-6">
            {/* Header Section */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl flex items-center gap-2">
                  <Heart className="h-5 w-5 sm:h-6 sm:w-6 fill-current text-red-500" />
                  Your Favorite Places
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground mt-1">
                  {favoriteDestinations.length === 0 
                    ? "You haven't liked any destinations yet" 
                    : `${favoriteDestinations.length} destination${favoriteDestinations.length === 1 ? '' : 's'} saved`
                  }
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleBackToHome}
                className="text-xs sm:text-sm"
              >
                Back to Home
              </Button>
            </div>

            {/* Favorites Grid */}
            {favoriteDestinations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {favoriteDestinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    onLike={handleLike}
                    onViewDetails={handleViewDetails}
                    onViewFullMap={handleViewFullMap}
                    isLiked={likedDestinations.has(destination.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 sm:py-16">
                <Heart className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl mb-2">No favorites yet</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-6 max-w-md mx-auto">
                  Start exploring and click the heart icon on destinations you love to add them to your favorites.
                </p>
                <Button onClick={handleBackToHome} variant="default" size="sm">
                  Explore Destinations
                </Button>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t bg-muted/50 mt-8 sm:mt-12">
          <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
            <div className="text-center text-xs sm:text-sm text-muted-foreground space-y-2">
              <p>© 2024 TourExplorer. Made with ❤️ for travelers.</p>
              <p className="px-4">
                Demo app with simulated map integration.
              </p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h1 className="text-lg sm:text-xl">TourExplorer</h1>
              <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs">Beta</Badge>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-4">
              {currentView === "favorites" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToHome}
                  className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3 text-muted-foreground hover:text-foreground"
                  title="Back to Home"
                >
                  <Home className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Home</span>
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFavoritesClick}
                className={`flex items-center gap-1 sm:gap-2 text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3 ${
                  currentView === "favorites" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
                title="View Favorites"
              >
                <Heart className={`h-3 w-3 sm:h-4 sm:w-4 ${
                  likedDestinations.size > 0 
                    ? "fill-current text-red-500" 
                    : "stroke-current"
                }`} />
                <span className="hidden xs:inline">{likedDestinations.size}</span>
                <span className="hidden sm:inline">liked</span>
              </Button>
              <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <User className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>Welcome, {currentUser?.name}</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 w-8 sm:h-9 sm:w-9"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="space-y-4 sm:space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-3 sm:space-y-4 py-4 sm:py-8">
            <h2 className="text-xl sm:text-2xl">
              Welcome back, {currentUser?.name?.split(' ')[0]}! 
              <br className="sm:hidden" />
              <span className="block sm:inline sm:ml-2">Discover Amazing Places & Events</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              Explore tourist destinations and exciting events with interactive maps, reviews, and recommendations from fellow travelers.
            </p>
          </div>

          {/* Search and Filter */}
          <SearchFilter
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            selectedTags={selectedTags}
            onTagToggle={handleTagToggle}
            availableTags={availableTags}
            availableLocations={availableLocations}
          />

          {/* Results count */}
          <div className="flex items-center justify-between px-1">
            <p className="text-xs sm:text-sm text-muted-foreground">
              Showing {filteredDestinations.length} of {mockDestinations.length} results
            </p>
          </div>

          {/* Tabs for different views */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
            <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
              <TabsTrigger value="grid" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <Grid className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline">Grid</span>
                <span className="xs:hidden">⊞</span>
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <Map className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline">Map</span>
                <span className="xs:hidden">📍</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="grid" className="space-y-4 sm:space-y-6">
              {filteredDestinations.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredDestinations.map((destination) => (
                    <DestinationCard
                      key={destination.id}
                      destination={destination}
                      onLike={handleLike}
                      onViewDetails={handleViewDetails}
                      onViewFullMap={handleViewFullMap}
                      isLiked={likedDestinations.has(destination.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <Search className="h-8 w-8 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-3 sm:mb-4" />
                  <h3 className="text-base sm:text-lg">No results found</h3>
                  <p className="text-sm sm:text-base text-muted-foreground px-4">
                    Try adjusting your search criteria or filters.
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="map" className="space-y-4 sm:space-y-6">
              <MapView
                destinations={filteredDestinations}
                selectedDestination={selectedMapDestination}
                onDestinationSelect={setSelectedMapDestination}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-8 sm:mt-12">
        <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
          <div className="text-center text-xs sm:text-sm text-muted-foreground space-y-2">
            <p>© 2024 TourExplorer. Made with ❤️ for travelers.</p>
            <p className="px-4">
              Demo app with simulated map integration.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}