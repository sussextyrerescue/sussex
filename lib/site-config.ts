/**
 * Centralized business & navigation configuration for Sussex Rapid Mobile Tyre Rescue.
 */
export const siteConfig = {
  name: "Sussex Rapid Mobile Tyre Rescue",
  shortName: "Sussex Rapid Tyres",
  tagline: "24/7 Personal Mobile Tyre Fitting Across Sussex",
  description:
    "24/7 mobile tyre fitting, emergency roadside tyre rescue, puncture repairs, and locking wheel nut removal across Goring-by-Sea, Worthing, Brighton, Littlehampton, Crawley, and East & West Sussex.",
  phoneDisplay: "07883 095002",
  phoneHref: "tel:+447883095002",
  whatsappDisplay: "07883 095002",
  whatsappHref:
    "https://wa.me/447883095002?text=Hi%2C%20I%20need%20help%20with%20a%20tyre%20in%20Sussex.",
  address: {
    line1: "12 Frampton Court, Mulberry Lane",
    line2: "Goring-by-Sea, Worthing",
    postcode: "BN12 4NW",
    region: "West Sussex",
  },
  googleMapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-0.442%2C50.803%2C-0.403%2C50.824&layer=mapnik&marker=50.8138%2C-0.4228",
  googleMapLink:
    "https://maps.google.com/?q=12+Frampton+Court,+Mulberry+Lane,+Goring-by-Sea,+Worthing,+BN12+4NW",
  hours: {
    standard: "Open 24 Hours / 7 Days",
    emergency: "24/7 Roadside & Driveway Rescue",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Areas We Cover", href: "/areas" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  corridors: ["A27", "A259", "A23", "A24", "A26"],
} as const

export function buildWhatsappUrl(message: string) {
  return `https://wa.me/447883095002?text=${encodeURIComponent(message)}`
}
