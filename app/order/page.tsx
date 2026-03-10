import { Metadata } from "next"
import { Header } from "@/components/restaurant/header"
import { Footer } from "@/components/restaurant/footer"
import { OrderContent } from "@/components/order/order-content"
import { CartProvider } from "@/lib/cart-context"

export const metadata: Metadata = {
  title: "Order Online | Alibaba Kabob House",
  description: "Order your favorite dishes from Alibaba Kabob House for pickup or delivery.",
}

export default function OrderPage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <OrderContent />
        <Footer />
      </div>
    </CartProvider>
  )
}
