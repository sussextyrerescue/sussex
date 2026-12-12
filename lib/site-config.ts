/**
 * Centralized business & navigation configuration for Sussex Rapid Tyre Rescue.
 */
export const siteConfig = {
  name: "Sussex Rapid Tyre Rescue",
  shortName: "Sussex Rapid Tyre Rescue",
  tagline: "24/7 Mobile Tyre Fitting Based in Worthing, West Sussex",
  description:
    "24/7 mobile tyre fitting, emergency roadside tyre rescue, puncture repairs, and locking wheel nut removal — based in Worthing and serving all across East & West Sussex.",
  phoneDisplay: "07883 095002",
  phoneHref: "tel:+447883095002",
  whatsappDisplay: "07883 095002",
  whatsappHref:
    "https://wa.me/447883095002?text=Hi%2C%20I%20need%20help%20with%20a%20tyre%20in%20Sussex.",
  location: {
    baseSummary: "Based in Worthing, West Sussex",
    town: "Worthing",
    county: "West Sussex",
    region: "East & West Sussex",
  },
  googleMapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-0.435%2C50.798%2C-0.320%2C50.842&layer=mapnik&marker=50.8179%2C-0.3729",
  googleMapLink: "https://maps.google.com/?q=Worthing,+West+Sussex",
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
