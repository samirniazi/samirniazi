"use client"

import Link from "next/link"
import { Facebook, Instagram, Youtube } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const footerLinks = {
  experience: [
    { label: "Menu", href: "/menu" },
    { label: "Order Online", href: "/order" },
    { label: "Reservations", href: "/reserve" },
    { label: "Happy Hour", href: "/menu#drinks" },
  ],
  discover: [
    { label: "Our Story", href: "#story" },
    { label: "Careers", href: "#careers" },
    { label: "Press", href: "#press" },
    { label: "Blog", href: "#blog" },
  ],
  connect: [
    { label: "Contact Us", href: "#contact" },
    { label: "Catering", href: "#catering" },
    { label: "Private Events", href: "#events" },
    { label: "Feedback", href: "#feedback" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        {/* Logo */}
        <div className="mb-8">
          <Link href="/" className="inline-block">
            <span className="font-serif text-2xl font-bold tracking-tight">
              Alibaba Kabob House
            </span>
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mb-8">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="p-2 hover:opacity-80 transition-opacity"
              aria-label={social.label}
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        {/* Mobile Accordion Navigation */}
        <div className="md:hidden">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="experience" className="border-primary-foreground/20">
              <AccordionTrigger className="font-serif text-sm uppercase tracking-wider hover:no-underline">
                Experience
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pb-2">
                  {footerLinks.experience.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="discover" className="border-primary-foreground/20">
              <AccordionTrigger className="font-serif text-sm uppercase tracking-wider hover:no-underline">
                Discover
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pb-2">
                  {footerLinks.discover.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="connect" className="border-primary-foreground/20">
              <AccordionTrigger className="font-serif text-sm uppercase tracking-wider hover:no-underline">
                Connect
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pb-2">
                  {footerLinks.connect.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:grid grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider mb-4">
              Experience
            </h3>
            <ul className="space-y-3">
              {footerLinks.experience.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider mb-4">
              Discover
            </h3>
            <ul className="space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider mb-4">
              Connect
            </h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Links */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-wrap gap-4 text-xs opacity-80 mb-4">
            <Link href="#terms" className="hover:opacity-100 transition-opacity">
              Terms of Use
            </Link>
            <span>•</span>
            <Link href="#privacy" className="hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="#accessibility" className="hover:opacity-100 transition-opacity">
              Accessibility
            </Link>
            <span>•</span>
            <button className="hover:opacity-100 transition-opacity">
              Consent Preferences
            </button>
          </div>
          <p className="text-xs opacity-60">
            © Alibaba Kabob House. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
