import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Shield, Clock } from "lucide-react";
import type { Expert } from "@shared/schema";

interface ExpertCardProps {
  expert: Expert;
  onViewProfile: (expertId: string) => void;
}

export default function ExpertCard({ expert, onViewProfile }: ExpertCardProps) {
  const getAvailabilityBadge = (availability: string) => {
    switch (availability) {
      case 'available':
        return <Badge className="bg-green-600 text-white">Available</Badge>;
      case 'busy':
        return <Badge className="bg-yellow-600 text-white">Busy</Badge>;
      case 'unavailable':
        return <Badge className="bg-red-600 text-white">Unavailable</Badge>;
      default:
        return <Badge className="bg-gray-600 text-white">Unknown</Badge>;
    }
  };

  return (
    <Card className="bg-dark-primary border-gray-700 hover:border-blue-accent transition-all duration-200 hover:transform hover:scale-105 cursor-pointer overflow-hidden">
      <div className="relative">
        <img 
          src={expert.imageUrl} 
          alt={expert.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 right-4">
          {getAvailabilityBadge(expert.availability)}
        </div>
        {expert.verified && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-blue-accent text-white flex items-center">
              <Shield className="w-3 h-3 mr-1" />
              Verified
            </Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-1">{expert.name}</h3>
            <p className="text-blue-accent font-medium">{expert.title}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center text-yellow-400 mb-1">
              <Star className="w-4 h-4 fill-current" />
              <span className="ml-1 text-white font-medium">{expert.rating}</span>
              <span className="text-gray-400 text-sm ml-1">({expert.reviewCount})</span>
            </div>
          </div>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3">
          {expert.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {expert.skills.slice(0, 3).map((skill) => (
            <Badge 
              key={skill} 
              variant="secondary"
              className="bg-dark-secondary text-blue-accent px-2 py-1 text-xs"
            >
              {skill}
            </Badge>
          ))}
          {expert.skills.length > 3 && (
            <Badge 
              variant="secondary"
              className="bg-dark-secondary text-gray-400 px-2 py-1 text-xs"
            >
              +{expert.skills.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex justify-between items-center">
          <div className="text-white">
            <span className="text-2xl font-bold">${expert.hourlyRate}</span>
            <span className="text-gray-400 text-sm">/hour</span>
          </div>
          <Button 
            onClick={() => onViewProfile(expert.id)}
            className="bg-blue-accent hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
