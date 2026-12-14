export interface SussexArea {
  id: string
  name: string
  shortName: string
  county: "East Sussex" | "West Sussex"
  avgEta: string
  summary: string
  mapX: number
  mapY: number
  labelAbove?: boolean
}

export const sussexAreas: SussexArea[] = [
  {
    id: "worthing",
    name: "Worthing",
    shortName: "Worthing",
    county: "West Sussex",
    avgEta: "15–30 min",
    summary:
      "Based in Worthing, West Sussex — fast 24/7 mobile tyre fitting, puncture repairs, and balancing at your home, workplace, or roadside.",
    mapX: 216,
    mapY: 246,
    labelAbove: true,
  },
  {
    id: "brighton-hove",
    name: "Brighton & Hove",
    shortName: "Brighton & Hove",
    county: "East Sussex",
    avgEta: "30–45 min",
    summary:
      "24/7 mobile tyre fitting, puncture repairs, and wheel balancing delivered straight to your location across Brighton & Hove.",
    mapX: 314,
    mapY: 246,
    labelAbove: false,
  },
  {
    id: "bognor-regis",
    name: "Littlehampton & Bognor Regis",
    shortName: "Littlehampton",
    county: "West Sussex",
    avgEta: "25–40 min",
    summary:
      "Same-day and emergency mobile tyre fitting at home, work, or roadside across Littlehampton and Bognor Regis.",
    mapX: 134,
    mapY: 256,
    labelAbove: false,
  },
  {
    id: "chichester",
    name: "Chichester & Arundel",
    shortName: "Chichester",
    county: "West Sussex",
    avgEta: "35–50 min",
    summary:
      "Mobile tyre replacement, puncture repair, and locking wheel nut removal across Chichester, Arundel, and surrounding West Sussex.",
    mapX: 72,
    mapY: 232,
    labelAbove: true,
  },
  {
    id: "horsham",
    name: "Horsham",
    shortName: "Horsham",
    county: "West Sussex",
    avgEta: "35–45 min",
    summary:
      "Driveway, workplace, and roadside mobile tyre replacement throughout Horsham and surrounding West Sussex.",
    mapX: 212,
    mapY: 94,
    labelAbove: true,
  },
  {
    id: "haywards-heath",
    name: "Haywards Heath & Burgess Hill",
    shortName: "Haywards Heath",
    county: "West Sussex",
    avgEta: "30–40 min",
    summary:
      "Mid-Sussex mobile tyre fitting and puncture repairs covering Haywards Heath, Burgess Hill, and nearby areas.",
    mapX: 352,
    mapY: 136,
    labelAbove: false,
  },
  {
    id: "crawley-gatwick",
    name: "Crawley",
    shortName: "Crawley",
    county: "West Sussex",
    avgEta: "30–45 min",
    summary:
      "24/7 mobile tyre fitting, puncture repair, and roadside emergency support across Crawley and surrounding areas.",
    mapX: 316,
    mapY: 64,
    labelAbove: true,
  },
  {
    id: "lewes",
    name: "Lewes & Newhaven",
    shortName: "Lewes",
    county: "East Sussex",
    avgEta: "30–45 min",
    summary:
      "Mobile tyre fitting, wheel balancing, and puncture repairs across Lewes, Newhaven, and surrounding East Sussex.",
    mapX: 388,
    mapY: 218,
    labelAbove: true,
  },
  {
    id: "eastbourne",
    name: "Eastbourne & Seaford",
    shortName: "Eastbourne",
    county: "East Sussex",
    avgEta: "35–50 min",
    summary:
      "Mobile tyre fitting and 24/7 roadside assistance across Eastbourne, Seaford, and surrounding areas.",
    mapX: 474,
    mapY: 246,
    labelAbove: false,
  },
  {
    id: "hastings",
    name: "Hastings & Bexhill",
    shortName: "Hastings",
    county: "East Sussex",
    avgEta: "40–55 min",
    summary:
      "Emergency and scheduled mobile tyre replacement across Hastings, Bexhill, and surrounding East Sussex.",
    mapX: 562,
    mapY: 218,
    labelAbove: true,
  },
]
