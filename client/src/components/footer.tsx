import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-secondary border-t border-gray-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-blue-accent mb-4">ExpertConnect</div>
            <p className="text-gray-400 mb-6 max-w-md">
              Connecting world-class experts with clients who demand excellence. Build your next project with confidence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><a href="/browse" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Browse Experts</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">How it Works</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Become an Expert</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-accent transition-colors duration-200">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ExpertConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
