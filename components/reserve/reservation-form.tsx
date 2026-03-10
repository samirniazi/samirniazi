"use client"

import { useState } from "react"
import { Calendar, Clock, Users, CheckCircle, Phone, Mail, User, MessageSquare, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

const partySizes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"]
const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
  "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
]

export function ReservationForm() {
  const [step, setStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    requests: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
      return
    }
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="bg-card border border-border rounded-3xl p-8 text-center shadow-xl animate-scale-in max-w-lg mx-auto">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 bg-green-100 rounded-full animate-pulse-ring" />
          <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-xl">
            <CheckCircle className="h-12 w-12 text-white" />
          </div>
        </div>
        
        <h2 className="font-serif text-3xl font-bold text-foreground mb-3">
          Reservation Confirmed!
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          We look forward to seeing you, {formData.name}!
        </p>
        
        <div className="bg-gradient-to-br from-muted to-muted/50 rounded-2xl p-6 mb-8 space-y-4 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-semibold text-foreground">{formData.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="font-semibold text-foreground">{formData.time}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Party Size</p>
              <p className="font-semibold text-foreground">
                {formData.guests} {parseInt(formData.guests) === 1 ? "guest" : "guests"}
              </p>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-8">
          A confirmation email has been sent to <span className="font-medium text-foreground">{formData.email}</span>
        </p>
        
        <div className="flex gap-3">
          <Button 
            onClick={() => {
              setIsSubmitted(false)
              setStep(1)
              setFormData({
                name: "",
                phone: "",
                email: "",
                date: "",
                time: "",
                guests: "",
                requests: "",
              })
            }} 
            variant="outline"
            className="flex-1 h-12 rounded-xl"
          >
            New Reservation
          </Button>
          <Button 
            className="flex-1 h-12 rounded-xl bg-primary"
          >
            Add to Calendar
          </Button>
        </div>
      </div>
    )
  }

  // Get tomorrow's date as min date
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  return (
    <div className="bg-card border border-border rounded-3xl shadow-xl overflow-hidden max-w-lg mx-auto animate-fade-in-up">
      {/* Step Indicator */}
      <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 p-6 border-b border-border">
        <div className="flex items-center justify-center gap-3">
          <div 
            className={cn(
              "flex items-center gap-2 transition-all duration-300",
              step >= 1 ? "opacity-100" : "opacity-50"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
              step >= 1 
                ? "bg-primary text-primary-foreground shadow-lg" 
                : "bg-muted text-muted-foreground"
            )}>
              {step > 1 ? <CheckCircle className="h-5 w-5" /> : "1"}
            </div>
            <span className={cn(
              "text-sm font-medium transition-colors",
              step >= 1 ? "text-foreground" : "text-muted-foreground"
            )}>
              Find a table
            </span>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
          <div 
            className={cn(
              "flex items-center gap-2 transition-all duration-300",
              step >= 2 ? "opacity-100" : "opacity-50"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
              step >= 2 
                ? "bg-primary text-primary-foreground shadow-lg" 
                : "bg-muted text-muted-foreground"
            )}>
              2
            </div>
            <span className={cn(
              "text-sm font-medium transition-colors",
              step >= 2 ? "text-foreground" : "text-muted-foreground"
            )}>
              Your details
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {step === 1 ? "Reserve Your Table" : "Almost There!"}
          </h2>
          <p className="text-muted-foreground mt-2">
            {step === 1 
              ? "Select your preferred date, time, and party size" 
              : "Just a few more details to confirm your reservation"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-5 animate-fade-in">
              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center gap-2 text-sm font-medium">
                  <Calendar className="h-4 w-4 text-primary" />
                  Date
                </Label>
                <Input 
                  id="date" 
                  type="date"
                  required
                  min={minDate}
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                />
              </div>

              {/* Time */}
              <div className="space-y-2">
                <Label htmlFor="time" className="flex items-center gap-2 text-sm font-medium">
                  <Clock className="h-4 w-4 text-primary" />
                  Time
                </Label>
                <Select 
                  value={formData.time} 
                  onValueChange={(value) => setFormData({ ...formData, time: value })}
                >
                  <SelectTrigger id="time" className="h-12 rounded-xl border-2 focus:border-primary">
                    <SelectValue placeholder="Select a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot} className="py-3">
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Party Size */}
              <div className="space-y-2">
                <Label htmlFor="guests" className="flex items-center gap-2 text-sm font-medium">
                  <Users className="h-4 w-4 text-primary" />
                  Number of Guests
                </Label>
                <Select 
                  value={formData.guests} 
                  onValueChange={(value) => setFormData({ ...formData, guests: value })}
                >
                  <SelectTrigger id="guests" className="h-12 rounded-xl border-2 focus:border-primary">
                    <SelectValue placeholder="Select party size" />
                  </SelectTrigger>
                  <SelectContent>
                    {partySizes.map((size) => (
                      <SelectItem key={size} value={size} className="py-3">
                        {size} {size === "1" ? "person" : "people"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full h-14 text-lg font-semibold rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all"
                disabled={!formData.date || !formData.time || !formData.guests}
              >
                Find Available Tables
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
          ) : (
            <div className="space-y-5 animate-fade-in">
              {/* Summary Card */}
              <div className="bg-gradient-to-br from-muted to-muted/50 rounded-xl p-4 flex items-center gap-4">
                <div className="flex-1 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-semibold text-sm text-foreground">{formData.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Time</p>
                    <p className="font-semibold text-sm text-foreground">{formData.time}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Guests</p>
                    <p className="font-semibold text-sm text-foreground">{formData.guests}</p>
                  </div>
                </div>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setStep(1)}
                  className="shrink-0"
                >
                  Edit
                </Button>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
                    <User className="h-4 w-4 text-primary" />
                    Full Name
                  </Label>
                  <Input 
                    id="name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium">
                      <Phone className="h-4 w-4 text-primary" />
                      Phone
                    </Label>
                    <Input 
                      id="phone" 
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                      className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2 text-sm font-medium">
                      <Mail className="h-4 w-4 text-primary" />
                      Email
                    </Label>
                    <Input 
                      id="email" 
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requests" className="flex items-center gap-2 text-sm font-medium">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    Special Requests <span className="text-muted-foreground font-normal">(optional)</span>
                  </Label>
                  <Textarea 
                    id="requests"
                    value={formData.requests}
                    onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                    placeholder="Birthday celebration, dietary restrictions, seating preferences..."
                    rows={3}
                    className="rounded-xl border-2 focus:border-primary transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button 
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1 h-14 rounded-xl"
                  onClick={() => setStep(1)}
                >
                  Back
                </Button>
                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className={cn(
                    "flex-[2] h-14 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all",
                    "bg-accent hover:bg-accent/90 text-accent-foreground"
                  )}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-3">
                      <span className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                      Confirming...
                    </span>
                  ) : (
                    "Confirm Reservation"
                  )}
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground pt-2">
                By confirming, you agree to receive text messages about your reservation.
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
