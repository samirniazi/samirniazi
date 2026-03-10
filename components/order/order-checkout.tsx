"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, MapPin, Clock, CheckCircle, Sparkles, CreditCard, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"

interface OrderCheckoutProps {
  onBack: () => void
  onPlaceOrder: () => void
  orderType: "pickup" | "delivery"
}

export function OrderCheckout({ onBack, onPlaceOrder, orderType }: OrderCheckoutProps) {
  const { items, total } = useCart()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    instructions: "",
  })

  const tax = total * 0.0875
  const deliveryFee = orderType === "delivery" ? 4.99 : 0
  const grandTotal = total + tax + deliveryFee

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <main className="flex-1 bg-background min-h-screen">
        <div className="container mx-auto px-4 py-12 max-w-lg">
          <div className="bg-card border border-border rounded-3xl p-8 text-center shadow-xl animate-scale-in">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 bg-green-100 rounded-full animate-pulse-ring" />
              <div className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-3">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Thank you, {formData.name}!
            </p>
            
            <div className="bg-gradient-to-br from-muted to-muted/50 rounded-2xl p-6 mb-8 text-left space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  {orderType === "pickup" ? (
                    <MapPin className="h-6 w-6 text-primary" />
                  ) : (
                    <Clock className="h-6 w-6 text-primary" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {orderType === "pickup" ? "Ready for Pickup" : "On Its Way"}
                  </p>
                  <p className="text-muted-foreground">
                    {orderType === "pickup" ? "25-35 minutes" : "40-50 minutes"}
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="font-mono text-lg font-bold text-primary">
                  #{Math.random().toString(36).substring(2, 8).toUpperCase()}
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Confirmation sent to {formData.email}
            </p>
            
            <Button 
              onClick={onPlaceOrder} 
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 h-14 text-lg font-semibold"
            >
              Start New Order
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-background pb-24 lg:pb-8 animate-fade-in">
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors group"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Menu</span>
        </button>

        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Order Type Info */}
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-5 flex items-center gap-4 border border-primary/20">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              {orderType === "pickup" ? (
                <MapPin className="h-6 w-6 text-primary" />
              ) : (
                <Clock className="h-6 w-6 text-primary" />
              )}
            </div>
            <div>
              <p className="font-semibold text-foreground text-lg">
                {orderType === "pickup" ? "Pickup at Alibaba Kabob House" : "Delivery"}
              </p>
              <p className="text-muted-foreground">
                {orderType === "pickup" 
                  ? "3788 Railroad Ave, Pittsburg, CA 94565" 
                  : "Estimated 40-50 minutes"}
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-5 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-serif text-2xl font-bold text-foreground">Contact Information</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                <Input 
                  id="name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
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
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email</Label>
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

          {/* Delivery Address */}
          {orderType === "delivery" && (
            <div className="space-y-5 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
              <h2 className="font-serif text-2xl font-bold text-foreground">Delivery Address</h2>
              <div className="space-y-2">
                <Label htmlFor="address" className="text-sm font-medium">Street Address</Label>
                <Input 
                  id="address" 
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="123 Main St, Apt 4B"
                  className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                />
              </div>
            </div>
          )}

          {/* Special Instructions */}
          <div className="space-y-5 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-serif text-2xl font-bold text-foreground">Special Instructions</h2>
            <Textarea 
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              placeholder="Any allergies or special requests?"
              rows={3}
              className="rounded-xl border-2 focus:border-primary transition-colors resize-none"
            />
          </div>

          {/* Order Summary */}
          <div className="bg-card border-2 border-border rounded-2xl overflow-hidden shadow-lg animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
            <div className="p-6 border-b border-border bg-muted/30">
              <h2 className="font-serif text-2xl font-bold text-foreground">Order Summary</h2>
            </div>
            <div className="p-6 space-y-4">
              {items.map((item, index) => (
                <div 
                  key={item.id} 
                  className="flex items-center gap-4 animate-fade-in"
                  style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                >
                  {item.image ? (
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <Sparkles className="h-5 w-5 text-muted-foreground/50" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-border bg-muted/30 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (8.75%)</span>
                <span className="text-foreground">${tax.toFixed(2)}</span>
              </div>
              {orderType === "delivery" && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="text-foreground">${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-bold pt-4 border-t border-border">
                <span>Total</span>
                <span className="text-primary">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Promo Code */}
          <div className="flex gap-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex-1 relative">
              <Gift className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Promo code"
                className="h-12 pl-12 rounded-xl border-2 focus:border-primary transition-colors"
              />
            </div>
            <Button variant="outline" className="h-12 px-6 rounded-xl">
              Apply
            </Button>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            disabled={isSubmitting}
            className={cn(
              "w-full h-14 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all",
              "bg-accent hover:bg-accent/90 text-accent-foreground"
            )}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-3">
                <span className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center gap-3">
                <CreditCard className="h-5 w-5" />
                Place Order - ${grandTotal.toFixed(2)}
              </span>
            )}
          </Button>
        </form>
      </div>
    </main>
  )
}
