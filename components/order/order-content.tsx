"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Plus, Minus, ShoppingCart, X, ChevronDown, Clock, Search, Flame, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useCart, CartItem } from "@/lib/cart-context"
import { menuCategories, MenuItem } from "@/lib/menu-data"
import { cn } from "@/lib/utils"
import { OrderCheckout } from "./order-checkout"

export function OrderContent() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)
  const [orderType, setOrderType] = useState<"pickup" | "delivery">("pickup")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [addedItemId, setAddedItemId] = useState<string | null>(null)
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})
  const { items, addItem, removeItem, updateQuantity, total, itemCount, clearCart } = useCart()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -70% 0px", threshold: 0 }
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const element = sectionRefs.current[id]
    if (element) {
      const yOffset = -140
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  const handleAddItem = (item: MenuItem) => {
    addItem(item)
    setAddedItemId(item.id)
    setTimeout(() => setAddedItemId(null), 600)
  }

  const handlePlaceOrder = () => {
    clearCart()
    setShowCheckout(false)
    setIsCartOpen(false)
  }

  if (showCheckout) {
    return (
      <OrderCheckout 
        onBack={() => setShowCheckout(false)} 
        onPlaceOrder={handlePlaceOrder}
        orderType={orderType}
      />
    )
  }

  return (
    <main className="flex-1 pb-24 lg:pb-0">
      {/* Order Type Bar */}
      <div className="bg-primary text-primary-foreground py-4 shadow-sm">
        <div className="container mx-auto px-4 flex items-center justify-center gap-3">
          <div className="flex items-center bg-primary-foreground/10 rounded-full p-1">
            <button
              onClick={() => setOrderType("pickup")}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-all duration-300",
                orderType === "pickup" 
                  ? "bg-card text-foreground shadow-md" 
                  : "text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              Pickup
            </button>
            <button
              onClick={() => setOrderType("delivery")}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-all duration-300",
                orderType === "delivery" 
                  ? "bg-card text-foreground shadow-md" 
                  : "text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              Delivery
            </button>
          </div>
          <div className="h-6 w-px bg-primary-foreground/20" />
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
            <Clock className="h-4 w-4" />
            <span>ASAP</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="sticky top-16 z-40 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto py-4 scrollbar-hide">
            <button className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full shrink-0 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <div className="h-6 w-px bg-border mx-2" />
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToSection(category.id)}
                className={cn(
                  "px-4 py-2 text-sm font-semibold uppercase tracking-wider whitespace-nowrap rounded-full transition-all duration-300",
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="container mx-auto px-4 py-8">
        {menuCategories.map((category, categoryIndex) => (
          <section
            key={category.id}
            id={category.id}
            ref={(el) => { sectionRefs.current[category.id] = el }}
            className="mb-12"
          >
            <div className="animate-fade-in-up" style={{ animationDelay: `${categoryIndex * 0.05}s` }}>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-2 tracking-tight">
                {category.name}
              </h2>
              {category.description && (
                <p className="text-muted-foreground mb-8 text-lg">{category.description}</p>
              )}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {category.items.map((item, itemIndex) => (
                <OrderMenuItem 
                  key={item.id} 
                  item={item} 
                  onAdd={() => handleAddItem(item)}
                  isAdded={addedItemId === item.id}
                  index={itemIndex}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Floating Cart Button */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetTrigger asChild>
          <button 
            className={cn(
              "fixed bottom-20 right-4 lg:bottom-6 lg:right-6 bg-primary text-primary-foreground p-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 z-50 group",
              itemCount > 0 && "animate-bounce-subtle"
            )}
          >
            <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
            {itemCount > 0 && (
              <>
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-md">
                  {itemCount}
                </span>
                <span className="absolute -top-1 -right-1 bg-accent rounded-full h-6 w-6 animate-pulse-ring" />
              </>
            )}
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full sm:w-[420px] bg-card flex flex-col p-0">
          <SheetHeader className="p-6 pb-4 border-b border-border">
            <SheetTitle className="font-serif text-2xl flex items-center gap-2">
              <ShoppingCart className="h-6 w-6 text-primary" />
              Your Order
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-16 animate-fade-in">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <ShoppingCart className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground">Add some delicious items to get started!</p>
              </div>
            ) : (
              <div className="space-y-1">
                {items.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="animate-slide-in-right"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <CartItemRow 
                      item={item} 
                      onUpdate={updateQuantity}
                      onRemove={removeItem}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
          {items.length > 0 && (
            <div className="border-t border-border p-6 space-y-4 bg-muted/30">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Tax & fees</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
              <Button 
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                onClick={() => setShowCheckout(true)}
              >
                Checkout
                <span className="ml-2 opacity-80">${total.toFixed(2)}</span>
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </main>
  )
}

function OrderMenuItem({ 
  item, 
  onAdd, 
  isAdded,
  index 
}: { 
  item: MenuItem
  onAdd: () => void
  isAdded: boolean
  index: number
}) {
  const isPopular = item.featured || item.name.includes("Qabuli") || item.name.includes("Mantu")
  
  return (
    <div 
      className={cn(
        "group flex gap-4 p-5 bg-card border border-border rounded-2xl transition-all duration-300",
        "hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5",
        isAdded && "border-accent ring-2 ring-accent/20"
      )}
      style={{ animationDelay: `${index * 0.03}s` }}
    >
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start gap-2">
          <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          {isPopular && (
            <Badge variant="secondary" className="shrink-0 bg-amber-100 text-amber-700 border-0 gap-1">
              <Flame className="h-3 w-3" />
              Popular
            </Badge>
          )}
        </div>
        <p className="text-primary font-bold text-lg mt-1">
          {typeof item.price === "number" ? `$${item.price.toFixed(2)}` : item.price}
        </p>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed flex-1">
          {item.description}
          {item.calories && (
            <span className="text-xs ml-1 opacity-75">[{item.calories} cal]</span>
          )}
        </p>
        {item.dietary && item.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.dietary.map((label) => (
              <Badge 
                key={label} 
                variant="outline" 
                className={cn(
                  "text-xs font-medium",
                  label === "GF" && "border-green-300 text-green-700 bg-green-50",
                  label === "V" && "border-emerald-300 text-emerald-700 bg-emerald-50",
                  label === "VG" && "border-lime-300 text-lime-700 bg-lime-50",
                  label === "Spicy" && "border-red-300 text-red-700 bg-red-50"
                )}
              >
                {label}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <div className="relative shrink-0">
        {item.image ? (
          <div className="relative w-28 h-28 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="w-28 h-28 rounded-xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-muted-foreground/50" />
          </div>
        )}
        <button
          onClick={onAdd}
          className={cn(
            "absolute -bottom-2 -right-2 rounded-full p-2.5 shadow-lg transition-all duration-300",
            isAdded 
              ? "bg-accent text-accent-foreground scale-110" 
              : "bg-card border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110"
          )}
        >
          <Plus className={cn("h-5 w-5", isAdded && "animate-bounce-subtle")} />
        </button>
      </div>
    </div>
  )
}

function CartItemRow({ 
  item, 
  onUpdate, 
  onRemove 
}: { 
  item: CartItem
  onUpdate: (id: string, qty: number) => void
  onRemove: (id: string) => void
}) {
  return (
    <div className="flex gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors group">
      {item.image ? (
        <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        </div>
      ) : (
        <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
          <Sparkles className="h-6 w-6 text-muted-foreground/50" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <h4 className="font-serif font-semibold text-foreground">{item.name}</h4>
          <button 
            onClick={() => onRemove(item.id)} 
            className="text-muted-foreground hover:text-destructive transition-colors p-1 -m-1 opacity-0 group-hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-primary font-bold mt-1">
          {typeof item.price === "number" ? `$${(item.price * item.quantity).toFixed(2)}` : item.price}
        </p>
        <div className="flex items-center gap-1 mt-3">
          <button 
            onClick={() => onUpdate(item.id, item.quantity - 1)}
            className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="text-sm font-bold w-8 text-center">{item.quantity}</span>
          <button 
            onClick={() => onUpdate(item.id, item.quantity + 1)}
            className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
