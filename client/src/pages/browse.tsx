import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Star, Clock, Shield, MapPin, Grid3X3, List } from "lucide-react";
import ExpertCard from "@/components/expert-card";
import type { Expert } from "@shared/schema";

export default function Browse() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const initialCategory = searchParams.get('category') || '';
  
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(initialCategory && initialCategory !== '' ? initialCategory : "all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const { data: experts = [], isLoading } = useQuery<Expert[]>({
    queryKey: ['/api/experts']
  });

  const filteredAndSortedExperts = useMemo(() => {
    let filtered = [...experts];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(expert =>
        expert.name.toLowerCase().includes(query) ||
        expert.title.toLowerCase().includes(query) ||
        expert.description.toLowerCase().includes(query) ||
        expert.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (categoryFilter && categoryFilter !== 'all') {
      filtered = filtered.filter(expert => expert.category === categoryFilter);
    }

    // Price range filter
    if (priceFilter && priceFilter !== 'all') {
      const [min, max] = priceFilter.split('-').map(p => p === '+' ? Infinity : parseInt(p));
      filtered = filtered.filter(expert => {
        const rate = parseFloat(expert.hourlyRate);
        return rate >= min && (max === undefined || rate <= max);
      });
    }

    // Active filters
    if (activeFilters.includes('rating')) {
      filtered = filtered.filter(expert => parseFloat(expert.rating) >= 4.5);
    }
    if (activeFilters.includes('availability')) {
      filtered = filtered.filter(expert => expert.availability === 'available');
    }
    if (activeFilters.includes('verified')) {
      filtered = filtered.filter(expert => expert.verified);
    }

    // Sorting
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      case 'price-low':
        filtered.sort((a, b) => parseFloat(a.hourlyRate) - parseFloat(b.hourlyRate));
        break;
      case 'price-high':
        filtered.sort((a, b) => parseFloat(b.hourlyRate) - parseFloat(a.hourlyRate));
        break;
      default:
        // relevance - keep current order
        break;
    }

    return filtered;
  }, [experts, searchQuery, categoryFilter, priceFilter, sortBy, activeFilters]);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const handleViewProfile = (expertId: string) => {
    // TODO: Navigate to expert profile page or show modal
    console.log('View expert profile:', expertId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-accent mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading experts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Discover Expert Professionals</h1>
          <p className="text-xl text-gray-400">Find the perfect expert for your project</p>
        </div>

        {/* Search and Filter Bar */}
        <Card className="bg-dark-primary border-gray-700 p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search experts, skills, or services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-dark-secondary text-white placeholder-gray-400 border-gray-600 rounded-lg px-4 py-3 pr-10 focus:ring-2 focus:ring-blue-accent focus:border-transparent"
                />
                <Search className="absolute right-3 top-3.5 h-4 w-4 text-gray-400" />
              </div>
            </div>
            
            <div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full bg-dark-secondary text-white border-gray-600 focus:ring-blue-accent">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-dark-secondary border-gray-600">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="business">Business Consulting</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="design">Design & Creative</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="legal">Legal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Select value={priceFilter} onValueChange={setPriceFilter}>
                <SelectTrigger className="w-full bg-dark-secondary text-white border-gray-600 focus:ring-blue-accent">
                  <SelectValue placeholder="Any Price" />
                </SelectTrigger>
                <SelectContent className="bg-dark-secondary border-gray-600">
                  <SelectItem value="all">Any Price</SelectItem>
                  <SelectItem value="0-50">$0 - $50/hr</SelectItem>
                  <SelectItem value="50-100">$50 - $100/hr</SelectItem>
                  <SelectItem value="100-200">$100 - $200/hr</SelectItem>
                  <SelectItem value="200+">$200+/hr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Filters Row */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button
            variant={activeFilters.includes('rating') ? 'default' : 'outline'}
            onClick={() => toggleFilter('rating')}
            className={`${
              activeFilters.includes('rating')
                ? 'bg-blue-accent text-white'
                : 'bg-dark-secondary text-gray-300 border-gray-600 hover:border-blue-accent hover:text-blue-accent'
            } transition-colors duration-200`}
          >
            <Star className="w-4 h-4 mr-2" />
            Top Rated
          </Button>
          
          <Button
            variant={activeFilters.includes('availability') ? 'default' : 'outline'}
            onClick={() => toggleFilter('availability')}
            className={`${
              activeFilters.includes('availability')
                ? 'bg-blue-accent text-white'
                : 'bg-dark-secondary text-gray-300 border-gray-600 hover:border-blue-accent hover:text-blue-accent'
            } transition-colors duration-200`}
          >
            <Clock className="w-4 h-4 mr-2" />
            Available Now
          </Button>
          
          <Button
            variant={activeFilters.includes('verified') ? 'default' : 'outline'}
            onClick={() => toggleFilter('verified')}
            className={`${
              activeFilters.includes('verified')
                ? 'bg-blue-accent text-white'
                : 'bg-dark-secondary text-gray-300 border-gray-600 hover:border-blue-accent hover:text-blue-accent'
            } transition-colors duration-200`}
          >
            <Shield className="w-4 h-4 mr-2" />
            Verified
          </Button>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-gray-400">
            <span className="font-medium">{filteredAndSortedExperts.length}</span> experts found
          </div>
          <div className="flex items-center gap-4">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-dark-secondary text-white border-gray-600 focus:ring-blue-accent">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-dark-secondary border-gray-600">
                <SelectItem value="relevance">Sort by Relevance</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex border border-gray-600 rounded-lg overflow-hidden">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 ${
                  viewMode === 'grid' ? 'bg-blue-accent text-white' : 'bg-dark-secondary text-gray-400'
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 ${
                  viewMode === 'list' ? 'bg-blue-accent text-white' : 'bg-dark-secondary text-gray-400'
                }`}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Expert Cards Grid */}
        {filteredAndSortedExperts.length === 0 ? (
          <Card className="bg-dark-primary border-gray-700 p-12">
            <CardContent className="text-center">
              <div className="text-gray-400 mb-4">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No experts found</h3>
                <p>Try adjusting your search criteria or filters to find more results.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
          }`}>
            {filteredAndSortedExperts.map((expert) => (
              <ExpertCard 
                key={expert.id} 
                expert={expert} 
                onViewProfile={handleViewProfile}
              />
            ))}
          </div>
        )}

        {/* Load More */}
        {filteredAndSortedExperts.length > 0 && (
          <div className="text-center mt-12">
            <Button 
              variant="outline"
              className="bg-dark-secondary border-2 border-blue-accent text-blue-accent hover:bg-blue-accent hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Load More Experts
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
