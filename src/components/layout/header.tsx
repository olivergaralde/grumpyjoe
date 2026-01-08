"use client"

import Link from "next/link"
import { MenuIcon, UtensilsCrossed } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"

const mainNav = [
  { label: "Home", href: "/", value: "home" },
  { label: "About", href: "/about", value: "about" },
  { label: "Locations", href: "/locations", value: "locations" },
  { label: "News & Promos", href: "/news-promos", value: "news-promos" },
  { label: "Menu", href: "/menu", value: "menu" },
] as const

const reservationLink = {
  label: "Reservation",
  href: "/reservation",
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center gap-3 px-3 md:px-6">
        {/* Left: Brand / Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border bg-primary/10">
            <UtensilsCrossed className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">
              Grumpy Joe
            </span>
          
          </span>
        </Link>

        {/* Center: Desktop navigation (tabs) */}
        <div className="hidden flex-1 justify-center md:flex">
          <nav aria-label="Main navigation" className="flex items-center">
            <Tabs defaultValue="home">
              <TabsList className="rounded-full border bg-muted/40 px-1 py-0.5">
                {mainNav.map((item) => (
                  <TabsTrigger
                    key={item.href}
                    value={item.value}
                    asChild
                    className="rounded-full px-3 py-1 text-xs sm:text-sm"
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </nav>
        </div>

        {/* Right: Reservation + Mobile menu */}
        <div className="ml-auto flex items-center gap-2">
          {/* Desktop: Reservation CTA on the far right */}
          <Button
            asChild
            className="hidden rounded-full px-4 text-xs sm:text-sm shadow-sm md:inline-flex"
          >
            <Link href={reservationLink.href}>{reservationLink.label}</Link>
          </Button>

          {/* Mobile: reservation + menu */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Highlighted Reservation on mobile too */}
            <Button size="sm" asChild className="rounded-full text-xs">
              <Link href={reservationLink.href}>{reservationLink.label}</Link>
            </Button>

            {/* Mobile menu using Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label="Open navigation menu"
                >
                  <MenuIcon className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col">
                <SheetHeader className="mb-4 mt-1">
                  <SheetTitle>Grumpy Joe</SheetTitle>
                </SheetHeader>

                <nav className="flex flex-1 flex-col gap-1 text-sm">
                  {mainNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-2 py-2 hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Separator className="my-2" />
                  <Link
                    href={reservationLink.href}
                    className="rounded-md px-2 py-2 font-medium text-primary hover:bg-primary/10"
                  >
                    {reservationLink.label}
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
