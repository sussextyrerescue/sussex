export interface TyreServiceItem {
  id: string
  title: string
  badge: string
  popular?: boolean
  shortDescription: string
  fullDescription: string
  responseWindow: string
  included: string[]
  priceFrom: string
  imageUrl: string
  imageAlt: string
}

export interface PricingInclusionRow {
  feature: string
  sussexMobile: string
  traditionalGarage: string
}

export const tyreServices: TyreServiceItem[] = [
  {
    id: "mobile-fitting",
    title: "Mobile Tyre Fitting",
    badge: "Home & Work",
    popular: true,
    shortDescription:
      "New tyres brought straight to your driveway, street, or workplace car park and fitted on the spot.",
    fullDescription:
      "Skip waiting in a tyre depot. Whether your car is parked at home in Goring-by-Sea or at work anywhere across Sussex, I arrive with the right tyre, fit it cleanly, balance the wheel, and test pressures before you drive.",
    responseWindow: "Same-day slots",
    included: [
      "Tyre supplied & fitted at your location",
      "Digital wheel balancing on board",
      "New rubber valve & torque check",
      "Old tyre safely taken away",
    ],
    priceFrom: "All-inclusive quote",
    imageUrl:
      "https://images.unsplash.com/photo-1645445522156-9ac06bc7a767?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Mobile tyre fitting and wheel installation",
  },
  {
    id: "emergency-callout",
    title: "24/7 Emergency Callout",
    badge: "Day & Night",
    popular: true,
    shortDescription:
      "Flat tyre or sudden blowout on the roadside, A27, A259, or A23? Direct 24/7 roadside rescue.",
    fullDescription:
      "When a kerb pinch or pothole leaves you stuck without a spare wheel, call or WhatsApp 07883 095002 directly. You speak straight to the fitter coming out to you — day, night, or weekend.",
    responseWindow: "Open 24/7",
    included: [
      "Direct phone & WhatsApp to the fitter",
      "Safe roadside lighting & hazard setup",
      "Fast help for cars without a spare tyre",
      "Upfront price agreed before setting off",
    ],
    priceFrom: "No hidden extras",
    imageUrl:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
    imageAlt: "24/7 emergency roadside car tyre assistance",
  },
  {
    id: "puncture-repair",
    title: "Puncture Repair",
    badge: "Save Your Tyre",
    shortDescription:
      "Honest puncture check first — if your tyre can be safely repaired to UK BSAU159 standard, we repair it on-site.",
    fullDescription:
      "Not every nail or slow puncture needs a brand-new tyre. I remove the wheel, inspect inside the tyre, and if it meets British Standard BSAU159 safety rules, fit a permanent internal plug-patch and rebalance.",
    responseWindow: "On-site fix",
    included: [
      "Full inside-tyre safety check first",
      "Permanent BSAU159 plug-patch repair",
      "Wheel re-balanced & pressure checked",
      "Honest advice if replacement is needed",
    ],
    priceFrom: "Saves replacing tyre",
    imageUrl:
      "https://images.unsplash.com/photo-1753030148890-56e451016a0f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Close-up tyre tread inspection for puncture repair",
  },
  {
    id: "locking-nut",
    title: "Locking Wheel Nut Removal",
    badge: "Lost Key Help",
    shortDescription:
      "Lost your locking wheel nut key or have a rounded bolt? Removed cleanly without damaging your alloy.",
    fullDescription:
      "A missing or snapped locking nut key does not need a recovery truck. Using specialist alloy-safe extraction tools, I remove stubborn locking nuts safely and fit your new tyre in the same visit.",
    responseWindow: "Same visit",
    included: [
      "Protective sleeves to shield alloy rims",
      "Works on most UK & European car models",
      "Missing key or rounded bolt extraction",
      "Tyre changed right after removal",
    ],
    priceFrom: "Per-wheel service",
    imageUrl:
      "https://images.unsplash.com/photo-1657779913243-6733f5d4961b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Alloy wheel rim and lug bolts for locking nut removal",
  },
  {
    id: "tpms",
    title: "TPMS Valve & Pressure Check",
    badge: "Leak & Sensor Fix",
    shortDescription:
      "Dashboard tyre pressure light staying on or leaking around the valve? On-site valve service & sensor reset.",
    fullDescription:
      "Slow air leaks often come from perished rubber valves or corroded TPMS stems rather than the tyre itself. I check pressure accuracy, replace faulty valves, and reset TPMS sensors where needed.",
    responseWindow: "Quick fix",
    included: [
      "Valve stem & core leak inspection",
      "Replacement rubber or alloy valve stems",
      "TPMS sensor check & dashboard reset",
      "Accurate tyre inflation to car spec",
    ],
    priceFrom: "Check & reset",
    imageUrl:
      "https://images.unsplash.com/photo-1767898000286-41f5a92111df?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Car tyre sidewall specs and valve pressure check",
  },
  {
    id: "vehicles-ev",
    title: "Car, 4x4, Van & EV Tyres",
    badge: "All Vehicles",
    shortDescription:
      "Everyday hatchbacks, SUVs, Extra-Load (XL) vans, run-flat tyres, and electric vehicles covered.",
    fullDescription:
      "From small city cars and family SUVs to commercial light vans and heavier EVs, every tyre is matched to your correct load and speed rating so your vehicle stays safe and MOT-ready.",
    responseWindow: "Budget to Premium",
    included: [
      "Budget, mid-range & major premium brands",
      "Extra Load (XL) & commercial van C-rated",
      "Run-flat & EV-suitable tyre options",
      "Matched to your exact sidewall spec",
    ],
    priceFrom: "All sizes available",
    imageUrl:
      "https://images.unsplash.com/photo-1671212041209-dd6ad053fd8d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Modern car tyre and alloy wheel for SUV, EV, and van fitting",
  },
]

export const pricingInclusions: PricingInclusionRow[] = [
  {
    feature: "Mobile fitter comes to your home, work, or roadside",
    sussexMobile: "Included in quote",
    traditionalGarage: "You drive or arrange recovery",
  },
  {
    feature: "Wheel balancing after fitting",
    sussexMobile: "Included as standard",
    traditionalGarage: "Often charged per wheel",
  },
  {
    feature: "New standard rubber valve",
    sussexMobile: "Included as standard",
    traditionalGarage: "Often added at till",
  },
  {
    feature: "Tyre pressure & TPMS check",
    sussexMobile: "Included as standard",
    traditionalGarage: "Extra diagnostic fee",
  },
  {
    feature: "Old tyre disposal",
    sussexMobile: "Included as standard",
    traditionalGarage: "Per-tyre disposal charge",
  },
  {
    feature: "Clear receipt sent via WhatsApp or SMS",
    sussexMobile: "Provided on completion",
    traditionalGarage: "Paper receipt at desk",
  },
]
