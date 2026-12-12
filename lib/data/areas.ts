export interface SussexArea {
  id: string
  name: string
  shortName: string
  county: "East Sussex" | "West Sussex"
  corridors: string[]
  avgEta: string
  summary: string
  landmarks: string[]
  mapX: number
  mapY: number
  labelAbove?: boolean
}

export interface CorridorEta {
  road: string
  route: string
  avgArrival: string
  coverageNote: string
}

export const sussexAreas: SussexArea[] = [
  {
    id: "worthing",
    name: "Worthing & Goring-by-Sea",
    shortName: "Worthing",
    county: "West Sussex",
    corridors: ["A259", "A27", "A24"],
    avgEta: "15–30 min",
    summary:
      "Based in Worthing, West Sussex — rapid response across Worthing seafront, Goring-by-Sea, Lancing, Broadwater, and Shoreham.",
    landmarks: ["Worthing Seafront", "Goring-by-Sea", "A27 Offington", "Lancing"],
    mapX: 216,
    mapY: 246,
    labelAbove: true,
  },
  {
    id: "brighton-hove",
    name: "Brighton & Hove",
    shortName: "Brighton & Hove",
    county: "East Sussex",
    corridors: ["A27", "A259", "A23"],
    avgEta: "30–45 min",
    summary:
      "Direct coastal A259 and A27 mobile tyre fitting across Portslade, Hove, Brighton Marina, Preston Park, and Patcham.",
    landmarks: ["Brighton Marina", "Hove Lawns", "Portslade", "A27 Patcham"],
    mapX: 314,
    mapY: 246,
    labelAbove: false,
  },
  {
    id: "bognor-regis",
    name: "Littlehampton & Bognor Regis",
    shortName: "Littlehampton",
    county: "West Sussex",
    corridors: ["A259", "A27"],
    avgEta: "25–40 min",
    summary:
      "Same-day driveway and seafront tyre fitting across Littlehampton, Rustington, Felpham, and Bognor Regis.",
    landmarks: ["Rustington", "Littlehampton Harbour", "Felpham", "Bognor Regis"],
    mapX: 134,
    mapY: 256,
    labelAbove: false,
  },
  {
    id: "chichester",
    name: "Chichester & Arundel",
    shortName: "Chichester",
    county: "West Sussex",
    corridors: ["A27", "A29"],
    avgEta: "35–50 min",
    summary:
      "West Sussex coverage from Arundel and Fontwell through to Chichester bypass and Goodwood.",
    landmarks: ["Chichester Bypass", "Goodwood", "Arundel", "Portfield"],
    mapX: 72,
    mapY: 232,
    labelAbove: true,
  },
  {
    id: "horsham",
    name: "Horsham & Steyning",
    shortName: "Horsham",
    county: "West Sussex",
    corridors: ["A24", "A264"],
    avgEta: "35–45 min",
    summary:
      "Driveway, workplace, and A24 mobile tyre replacement throughout Steyning, Southwater, Broadbridge Heath, and Horsham.",
    landmarks: ["Horsham Town", "Broadbridge Heath", "Steyning", "Southwater"],
    mapX: 212,
    mapY: 94,
    labelAbove: true,
  },
  {
    id: "haywards-heath",
    name: "Haywards Heath & Burgess Hill",
    shortName: "Haywards Heath",
    county: "West Sussex",
    corridors: ["A23", "A272"],
    avgEta: "30–40 min",
    summary:
      "Mid-Sussex rapid fitting covering Burgess Hill, Haywards Heath, Cuckfield, and Hassocks.",
    landmarks: ["Burgess Hill", "Haywards Heath", "A23 Hickstead", "Lindfield"],
    mapX: 352,
    mapY: 136,
    labelAbove: false,
  },
  {
    id: "crawley-gatwick",
    name: "Crawley & Gatwick",
    shortName: "Crawley / LGW",
    county: "West Sussex",
    corridors: ["A23", "M23"],
    avgEta: "30–45 min",
    summary:
      "A23 & M23 corridor support serving Manor Royal Business District, Crawley residential areas, and Gatwick commuters.",
    landmarks: ["Crawley Town", "Manor Royal", "Three Bridges", "A23 Pease Pottage"],
    mapX: 316,
    mapY: 64,
    labelAbove: true,
  },
  {
    id: "lewes",
    name: "Lewes & Newhaven",
    shortName: "Lewes",
    county: "East Sussex",
    corridors: ["A27", "A26"],
    avgEta: "30–45 min",
    summary:
      "Covering Lewes town, A27 Falmer & Southerham corridor, Peacehaven, Newhaven, and Ringmer.",
    landmarks: ["A27 Falmer", "Lewes Town", "Newhaven", "Peacehaven"],
    mapX: 388,
    mapY: 218,
    labelAbove: true,
  },
  {
    id: "eastbourne",
    name: "Eastbourne & Seaford",
    shortName: "Eastbourne",
    county: "East Sussex",
    corridors: ["A27", "A259", "A22"],
    avgEta: "35–50 min",
    summary:
      "Full coastal & Sovereign Harbour mobile tyre services, plus Seaford, Polegate, and Hailsham.",
    landmarks: ["Sovereign Harbour", "Seaford", "A27 Polegate", "Willingdon"],
    mapX: 474,
    mapY: 246,
    labelAbove: false,
  },
  {
    id: "hastings",
    name: "Hastings & Bexhill",
    shortName: "Hastings",
    county: "East Sussex",
    corridors: ["A259", "A21"],
    avgEta: "40–55 min",
    summary:
      "Emergency & scheduled tyre replacement across Bexhill-on-Sea, St Leonards-on-Sea, and Hastings.",
    landmarks: ["Bexhill-on-Sea", "St Leonards", "Hastings Old Town", "Battle"],
    mapX: 562,
    mapY: 218,
    labelAbove: true,
  },
]

export const corridorEtas: CorridorEta[] = [
  {
    road: "A27",
    route: "Chichester ↔ Worthing ↔ Brighton ↔ Lewes ↔ Eastbourne",
    avgArrival: "20–40 min",
    coverageNote: "Fast coastal dispatch from Worthing along the A27",
  },
  {
    road: "A259",
    route: "Bognor Regis ↔ Littlehampton ↔ Worthing ↔ Brighton ↔ Hastings",
    avgArrival: "15–45 min",
    coverageNote: "Direct seafront, town & commuter road support",
  },
  {
    road: "A23",
    route: "Crawley ↔ Haywards Heath ↔ Brighton",
    avgArrival: "30–45 min",
    coverageNote: "Covers Hickstead, Bolney, Pease Pottage & Patcham",
  },
  {
    road: "A24",
    route: "Horsham ↔ Washington ↔ Findon ↔ Worthing",
    avgArrival: "25–40 min",
    coverageNote: "Quick north-south route straight out of Worthing",
  },
  {
    road: "A26",
    route: "Newhaven ↔ Lewes ↔ Uckfield",
    avgArrival: "35–50 min",
    coverageNote: "Village & rural roadside dispatch available 24/7",
  },
]
