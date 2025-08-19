import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <nav className="bg-dark-secondary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-accent">
              ExpertConnect
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link 
                href="/" 
                className={`px-3 py-2 font-medium transition-colors duration-200 ${
                  isActive('/') ? 'text-blue-accent' : 'text-gray-300 hover:text-blue-accent'
                }`}
              >
                Home
              </Link>
              <Link 
                href="/browse" 
                className={`px-3 py-2 font-medium transition-colors duration-200 ${
                  isActive('/browse') ? 'text-blue-accent' : 'text-gray-300 hover:text-blue-accent'
                }`}
              >
                Browse Experts
              </Link>
              <a 
                href="#how-it-works" 
                className="text-gray-300 hover:text-blue-accent px-3 py-2 font-medium transition-colors duration-200"
              >
                How it Works
              </a>
              <Button className="bg-blue-accent hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                Get Started
              </Button>
            </div>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-400 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-dark-primary">
              <Link 
                href="/" 
                className={`block px-3 py-2 font-medium transition-colors duration-200 ${
                  isActive('/') ? 'text-blue-accent' : 'text-gray-300'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/browse" 
                className={`block px-3 py-2 font-medium transition-colors duration-200 ${
                  isActive('/browse') ? 'text-blue-accent' : 'text-gray-300'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Browse Experts
              </Link>
              <a 
                href="#how-it-works" 
                className="block text-gray-300 px-3 py-2 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                How it Works
              </a>
              <Button className="bg-blue-accent hover:bg-blue-600 text-white mx-3 my-2 w-auto">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
