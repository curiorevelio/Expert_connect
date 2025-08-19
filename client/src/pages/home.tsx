import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Lock, TrendingUp, Code, Palette, Megaphone } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  count: number;
}

export default function Home() {
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories']
  });

  const getIconComponent = (iconName: string) => {
    const iconMap = {
      'chart-line': TrendingUp,
      'code': Code,
      'palette': Palette,
      'bullhorn': Megaphone,
      'dollar-sign': TrendingUp,
      'scale': Shield
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || TrendingUp;
    return <IconComponent className="w-6 h-6 text-blue-accent" />;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark-primary via-dark-secondary to-blue-primary py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Connect with World-Class
              <span className="text-blue-accent"> Experts</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover and hire top-tier professionals for your projects. From business consulting to technical expertise, find the perfect match for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/browse">
                <Button size="lg" className="bg-blue-accent hover:bg-blue-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-200 transform hover:scale-105">
                  Browse Experts
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-blue-accent text-blue-accent hover:bg-blue-accent hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-200"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why Choose ExpertConnect?</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">Built for professionals who demand excellence and clients who deserve the best</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-dark-primary border-gray-700 hover:border-blue-accent transition-colors duration-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-blue-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Verified Experts</h3>
                <p className="text-gray-400 leading-relaxed">All professionals undergo thorough verification including background checks, skill assessments, and portfolio reviews.</p>
              </CardContent>
            </Card>

            <Card className="bg-dark-primary border-gray-700 hover:border-blue-accent transition-colors duration-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-blue-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Fast Matching</h3>
                <p className="text-gray-400 leading-relaxed">Our AI-powered matching system connects you with the right expert in minutes, not days.</p>
              </CardContent>
            </Card>

            <Card className="bg-dark-primary border-gray-700 hover:border-blue-accent transition-colors duration-200">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Lock className="w-8 h-8 text-blue-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Secure Payments</h3>
                <p className="text-gray-400 leading-relaxed">Enterprise-grade security with escrow protection and milestone-based payments for your peace of mind.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-dark-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Popular Categories</h2>
            <p className="text-xl text-gray-400">Explore expertise across diverse professional domains</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/browse?category=${category.id}`}>
                <Card className="group cursor-pointer bg-gradient-to-br from-dark-secondary to-slate-medium border-gray-700 hover:border-blue-accent transition-all duration-200 hover:transform hover:scale-105">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-blue-accent/20 rounded-lg flex items-center justify-center mb-4">
                      {getIconComponent(category.icon)}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{category.description}</p>
                    <div className="text-blue-accent font-medium">{category.count}+ Experts</div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/browse">
              <Button className="bg-blue-accent hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                View All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
