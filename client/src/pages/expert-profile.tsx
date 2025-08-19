import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import BookingDialog from "@/components/booking-dialog";
import {
  Star,
  Shield,
  MapPin,
  Clock,
  DollarSign,
  User,
  Calendar,
} from "lucide-react";
import type { Expert, Service, Testimonial } from "@shared/schema";

export default function ExpertProfile() {
  const { id } = useParams<{ id: string }>();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);

  const { data: expert, isLoading: expertLoading } = useQuery<Expert>({
    queryKey: ["/api/experts", id],
    enabled: !!id,
  });

  const { data: services, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/experts", id, "services"],
    enabled: !!id,
  });

  const { data: testimonials, isLoading: testimonialsLoading } = useQuery<
    Testimonial[]
  >({
    queryKey: ["/api/experts", id, "testimonials"],
    enabled: !!id,
  });

  if (expertLoading) {
    return (
      <div className="min-h-screen bg-dark-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/4 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-gray-700 rounded-lg"></div>
                <div className="h-48 bg-gray-700 rounded-lg"></div>
              </div>
              <div className="space-y-6">
                <div className="h-96 bg-gray-700 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!expert) {
    return (
      <div className="min-h-screen bg-dark-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">
              Expert Not Found
            </h1>
            <p className="text-gray-400">
              The expert you're looking for doesn't exist.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const getAvailabilityBadge = (availability: string) => {
    switch (availability) {
      case "available":
        return (
          <Badge className="bg-green-600 text-white">
            <Clock className="w-3 h-3 mr-1" />
            Available
          </Badge>
        );
      case "busy":
        return (
          <Badge className="bg-yellow-600 text-white">
            <Clock className="w-3 h-3 mr-1" />
            Busy
          </Badge>
        );
      case "unavailable":
        return (
          <Badge className="bg-red-600 text-white">
            <Clock className="w-3 h-3 mr-1" />
            Unavailable
          </Badge>
        );
      default:
        return (
          <Badge className="bg-gray-600 text-white">
            <Clock className="w-3 h-3 mr-1" />
            Unknown
          </Badge>
        );
    }
  };

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setIsBookingDialogOpen(true);
  };

  const handleCloseBookingDialog = () => {
    setIsBookingDialogOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen bg-dark-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Expert Profile</h1>
          <p className="text-gray-400">
            Connect with {expert.name} for professional services
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Expert Details Section */}
            <Card className="bg-dark-secondary border-gray-700">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Expert Photo and Basic Info */}
                  <div className="flex-shrink-0">
                    <Avatar className="w-32 h-32 border-4 border-blue-accent">
                      <AvatarImage src={expert.imageUrl} alt={expert.name} />
                      <AvatarFallback className="text-2xl">
                        {expert.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h2 className="text-3xl font-bold text-white mb-2">
                          {expert.name}
                        </h2>
                        <p className="text-xl text-blue-accent font-medium mb-2">
                          {expert.title}
                        </p>
                        {expert.location && (
                          <div className="flex items-center text-gray-400 mb-2">
                            <MapPin className="w-4 h-4 mr-1" />
                            {expert.location}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        {getAvailabilityBadge(expert.availability)}
                        {expert.verified && (
                          <Badge className="bg-blue-accent text-white">
                            <Shield className="w-3 h-3 mr-1" />
                            Verified Expert
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Rating and Experience */}
                    <div className="flex flex-wrap items-center gap-6 mb-4">
                      <div className="flex items-center">
                        <div className="flex items-center text-yellow-400 mr-2">
                          <Star className="w-5 h-5 fill-current" />
                          <span className="ml-1 text-white font-semibold text-lg">
                            {expert.rating}
                          </span>
                        </div>
                        <span className="text-gray-400">
                          ({expert.reviewCount} reviews)
                        </span>
                      </div>

                      <div className="flex items-center text-gray-400">
                        <Calendar className="w-4 h-4 mr-2" />
                        {expert.experience} years experience
                      </div>

                      <div className="flex items-center text-gray-400">
                        <DollarSign className="w-4 h-4 mr-1" />
                        <span className="text-white font-semibold">
                          ${expert.hourlyRate}
                        </span>
                        <span className="text-gray-400 ml-1">/hour</span>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-400 mb-2">
                        SKILLS
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {expert.skills.map((skill, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="bg-dark-primary text-gray-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-2">
                        ABOUT
                      </h4>
                      <p className="text-gray-300 leading-relaxed">
                        {expert.description}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Services Section */}
            <Card className="bg-dark-secondary border-gray-700">
              <CardHeader>
                <CardTitle className="text-white text-xl">
                  Services Offered
                </CardTitle>
              </CardHeader>
              <CardContent>
                {servicesLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-24 bg-gray-700 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : services && services.length > 0 ? (
                  <div className="space-y-4">
                    {services.map((service) => (
                      <Card
                        key={service.id}
                        className="bg-dark-primary border-gray-600"
                      >
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold text-white mb-2">
                                {service.title}
                              </h4>
                              <p className="text-gray-400 text-sm mb-3">
                                {service.description}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-gray-400">
                                <span className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1" />
                                  {service.duration}
                                </span>
                                <Badge
                                  variant="secondary"
                                  className="bg-gray-700 text-gray-300"
                                >
                                  {service.category}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-white mb-2">
                                ${service.price}
                              </div>
                              <Button 
                                onClick={() => handleBookService(service)}
                                className="bg-blue-accent hover:bg-blue-600 text-white"
                              >
                                Book Service
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">
                    No services available at the moment.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Testimonials */}
          <div>
            <Card className="bg-dark-secondary border-gray-700">
              <CardHeader>
                <CardTitle className="text-white text-xl flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Client Testimonials
                </CardTitle>
              </CardHeader>
              <CardContent>
                {testimonialsLoading ? (
                  <div className="space-y-6">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-32 bg-gray-700 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : testimonials && testimonials.length > 0 ? (
                  <div className="space-y-6">
                    {testimonials.map((testimonial) => (
                      <div
                        key={testimonial.id}
                        className="border-b border-gray-700 last:border-b-0 pb-6 last:pb-0"
                      >
                        <div className="flex items-center mb-3">
                          <div className="flex items-center text-yellow-400 mr-2">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="ml-1 text-white font-medium">
                              {testimonial.rating}
                            </span>
                          </div>
                          {testimonial.projectType && (
                            <Badge
                              variant="secondary"
                              className="bg-gray-700 text-gray-300 text-xs"
                            >
                              {testimonial.projectType}
                            </Badge>
                          )}
                        </div>

                        <blockquote className="text-gray-300 text-sm mb-3 italic">
                          "{testimonial.content}"
                        </blockquote>

                        <div className="text-xs text-gray-400">
                          <div className="font-medium text-gray-300">
                            {testimonial.clientName}
                          </div>
                          {testimonial.clientTitle && (
                            <div>{testimonial.clientTitle}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">
                    No testimonials available yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Booking Dialog */}
        {selectedService && expert && (
          <BookingDialog
            isOpen={isBookingDialogOpen}
            onClose={handleCloseBookingDialog}
            service={selectedService}
            expert={expert}
          />
        )}
      </div>
    </div>
  );
}
