export interface CustomerReview {
  id: string
  name: string
  initials: string
  location: string
  vehicle: string
  serviceTag: string
  rating: number
  quote: string
}

/**
 * Verified local driver testimonials — add more reviews anytime to include them in the auto-slider.
 */
export const customerReviews: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Oliver H.",
    initials: "OH",
    location: "Worthing, West Sussex",
    vehicle: "VW Golf",
    serviceTag: "Driveway Tyre Fit",
    rating: 5,
    quote:
      "Woke up to a completely flat front tyre before work. Sent a quick photo on WhatsApp to 07883 095002 and he arrived in Worthing within half an hour and sorted it cleanly.",
  },
  {
    id: "rev-2",
    name: "Claire W.",
    initials: "CW",
    location: "Worthing, West Sussex",
    vehicle: "Volvo XC40",
    serviceTag: "Puncture Repair",
    rating: 5,
    quote:
      "I expected to pay for a brand new tyre after picking up a screw. He checked inside the tyre first, confirmed it was safe for a proper BSAU159 repair, and saved me a small fortune.",
  },
  {
    id: "rev-3",
    name: "Daniel K.",
    initials: "DK",
    location: "A27 Shoreham / Lancing",
    vehicle: "Ford Transit",
    serviceTag: "24/7 Roadside Rescue",
    rating: 5,
    quote:
      "Blew a rear van tyre late in the evening. Really refreshing speaking directly to the fitter rather than a call centre. Quick arrival, balanced on the van, back on the road fast.",
  },
  {
    id: "rev-4",
    name: "Hannah P.",
    initials: "HP",
    location: "Brighton, East Sussex",
    vehicle: "BMW 3 Series",
    serviceTag: "Locking Nut + Tyre",
    rating: 5,
    quote:
      "My locking wheel nut key rounded off and another garage wanted the car towed. He removed the stuck bolt without touching my alloy and fitted the new tyre in one visit.",
  },
  {
    id: "rev-5",
    name: "Mark T.",
    initials: "MT",
    location: "Littlehampton, West Sussex",
    vehicle: "Nissan Qashqai",
    serviceTag: "2x Front Tyres",
    rating: 5,
    quote:
      "Fitted two new mid-range tyres on my driveway while I worked from home. Fair upfront quote with balancing and old tyre disposal already included.",
  },
  {
    id: "rev-6",
    name: "Sophie R.",
    initials: "SR",
    location: "Horsham, West Sussex",
    vehicle: "Audi A3",
    serviceTag: "Valve & Pressure Fix",
    rating: 5,
    quote:
      "Kept losing air every couple of days. Found a cracked valve stem straight away, replaced it, balanced the wheel, and cleared the dashboard warning light.",
  },
]
