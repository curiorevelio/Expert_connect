
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, Clock, DollarSign, User, CheckCircle } from "lucide-react";
import type { Service, Expert } from "@shared/schema";

interface BookingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service;
  expert: Expert;
}

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export default function BookingDialog({ isOpen, onClose, service, expert }: BookingDialogProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [bookingStep, setBookingStep] = useState<"selection" | "confirmation" | "success">("selection");

  // Mock time slots for the selected date
  const timeSlots: TimeSlot[] = [
    { id: "9-00", time: "9:00 AM", available: true },
    { id: "10-00", time: "10:00 AM", available: false },
    { id: "11-00", time: "11:00 AM", available: true },
    { id: "2-00", time: "2:00 PM", available: true },
    { id: "3-00", time: "3:00 PM", available: true },
    { id: "4-00", time: "4:00 PM", available: false },
    { id: "5-00", time: "5:00 PM", available: true },
  ];

  const handleTimeSlotSelect = (timeSlotId: string) => {
    setSelectedTimeSlot(timeSlotId);
  };

  const handleConfirmBooking = () => {
    if (selectedDate && selectedTimeSlot) {
      setBookingStep("confirmation");
    }
  };

  const handleFinalBooking = () => {
    // In a real app, this would make an API call to create the booking
    setBookingStep("success");
  };

  const handleClose = () => {
    setBookingStep("selection");
    setSelectedDate(new Date());
    setSelectedTimeSlot("");
    onClose();
  };

  const getSelectedTimeSlotText = () => {
    const slot = timeSlots.find(slot => slot.id === selectedTimeSlot);
    return slot ? slot.time : "";
  };

  if (bookingStep === "success") {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md bg-dark-secondary border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center">
              <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
              Booking Confirmed!
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Your booking has been successfully confirmed.
            </DialogDescription>
          </DialogHeader>

          <div className="py-6">
            <Card className="bg-dark-primary border-gray-600">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Service:</span>
                    <span className="text-white font-medium">{service.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Expert:</span>
                    <span className="text-white font-medium">{expert.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date:</span>
                    <span className="text-white font-medium">
                      {selectedDate?.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Time:</span>
                    <span className="text-white font-medium">{getSelectedTimeSlotText()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration:</span>
                    <span className="text-white font-medium">{service.duration}</span>
                  </div>
                  <Separator className="bg-gray-600" />
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total:</span>
                    <span className="text-white font-bold text-lg">${service.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <DialogFooter>
            <Button onClick={handleClose} className="w-full bg-blue-accent hover:bg-blue-600 text-white">
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  if (bookingStep === "confirmation") {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-lg bg-dark-secondary border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white">Confirm Your Booking</DialogTitle>
            <DialogDescription className="text-gray-400">
              Please review your booking details before confirming.
            </DialogDescription>
          </DialogHeader>

          <div className="py-6">
            <Card className="bg-dark-primary border-gray-600">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg">{expert.name}</h3>
                    <p className="text-blue-accent">{expert.title}</p>
                    <div className="flex items-center text-gray-400 text-sm mt-1">
                      <Badge className="bg-green-600 text-white text-xs">Available</Badge>
                    </div>
                  </div>
                </div>

                <Separator className="bg-gray-600 mb-4" />

                <div className="space-y-3">
                  <div>
                    <h4 className="text-white font-medium mb-2">{service.title}</h4>
                    <p className="text-gray-400 text-sm">{service.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center text-gray-400">
                      <CalendarDays className="w-4 h-4 mr-2" />
                      {selectedDate?.toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Clock className="w-4 h-4 mr-2" />
                      {getSelectedTimeSlotText()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-600">
                    <div className="flex items-center text-gray-400">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span>Duration: {service.duration}</span>
                    </div>
                    <div className="text-white font-bold text-xl">${service.price}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setBookingStep("selection")}
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Back
            </Button>
            <Button
              onClick={handleFinalBooking}
              className="flex-1 bg-blue-accent hover:bg-blue-600 text-white"
            >
              Confirm Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl bg-dark-secondary border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-white">Book Service: {service.title}</DialogTitle>
          <DialogDescription className="text-gray-400">
            Select your preferred date and time slot for the session.
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 py-6">
          {/* Calendar Section */}
          <div>
            <h3 className="text-white font-medium mb-4">Select Date</h3>
            <div className="bg-dark-primary rounded-lg p-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                className="rounded-md border-0"
              />
            </div>
          </div>

          {/* Time Slots Section */}
          <div>
            <h3 className="text-white font-medium mb-4">
              Available Time Slots
              {selectedDate && (
                <span className="text-gray-400 text-sm ml-2">
                  for {selectedDate.toLocaleDateString()}
                </span>
              )}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => (
                <Button
                  key={slot.id}
                  variant={selectedTimeSlot === slot.id ? "default" : "outline"}
                  disabled={!slot.available}
                  onClick={() => handleTimeSlotSelect(slot.id)}
                  className={`h-12 ${
                    selectedTimeSlot === slot.id
                      ? "bg-blue-accent hover:bg-blue-600 text-white border-blue-accent"
                      : slot.available
                      ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                      : "border-gray-700 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  {slot.time}
                </Button>
              ))}
            </div>

            {selectedDate && selectedTimeSlot && (
              <Card className="mt-6 bg-dark-primary border-gray-600">
                <CardContent className="p-4">
                  <h4 className="text-white font-medium mb-2">Booking Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Service:</span>
                      <span className="text-white">{service.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white">{service.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Date & Time:</span>
                      <span className="text-white">
                        {selectedDate.toLocaleDateString()} at {getSelectedTimeSlotText()}
                      </span>
                    </div>
                    <Separator className="bg-gray-600" />
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total:</span>
                      <span className="text-white font-bold">${service.price}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleClose}
            className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmBooking}
            disabled={!selectedDate || !selectedTimeSlot}
            className="flex-1 bg-blue-accent hover:bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Confirmation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
