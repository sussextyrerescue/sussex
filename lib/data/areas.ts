export interface SussexArea {
  id: string
  name: string
  shortName: string
  county: "East Sussex" | "West Sussex"
  postcodes: string[]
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
    name: "Goring-by-Sea & Worthing",
    shortName: "Goring & Worthing",
    county: "West Sussex",
    postcodes: ["BN12", "BN11", "BN13", "BN14", "BN15"],
    corridors: ["A259", "A27", "A24"],
    avgEta: "15–30 min",
    summary:
      "Our home base at 12 Frampton Court, Mulberry Lane (BN12 4NW) — rapid response across Goring-by-Sea, Worthing, Lancing, and Shoreham.",
    landmarks: ["Goring-by-Sea (Base)", "Worthing Seafront", "A27 Offington", "Lancing"],
    mapX: 216,
    mapY: 246,
    labelAbove: true,
  },
  {
    id: "brighton-hove",
    name: "Brighton & Hove",
    shortName: "Brighton & Hove",
    county: "East Sussex",
    postcodes: ["BN1", "BN2", "BN3", "BN41", "BN42"],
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
    id: "crawley-gatwick",
    name: "Crawley & Gatwick",
    shortName: "Crawley / LGW",
    county: "West Sussex",
    postcodes: ["RH10", "RH11", "RH6"],
    corridors: ["A23", "M23"],
    avgEta: "30–45 min",
    summary:
      "Dedicated A23 & M23 response unit serving Manor Royal Business District, Crawley residential estates, and Gatwick airport car parks.",
    landmarks: ["Gatwick North & South", "Manor Royal", "Three Bridges", "A23 Pease Pottage"],
    mapX: 316,
    mapY: 64,
    labelAbove: true,
  },
  {
    id: "horsham",
    name: "Horsham & Southwater",
    shortName: "Horsham",
    county: "West Sussex",
    postcodes: ["RH12", "RH13"],
    corridors: ["A24", "A264"],
    avgEta: "35–45 min",
    summary:
      "Driveway, workplace, and A24 bypass mobile tyre replacement throughout Horsham, Broadbridge Heath, and Billingshurst.",
    landmarks: ["Horsham Town", "Broadbridge Heath", "A24 Hop Oast", "Southwater"],
    mapX: 212,
    mapY: 94,
    labelAbove: true,
  },
  {
    id: "haywards-heath",
    name: "Haywards Heath & Burgess Hill",
    shortName: "Haywards Heath",
    county: "West Sussex",
    postcodes: ["RH15", "RH16", "RH17"],
    corridors: ["A23", "A272"],
    avgEta: "30–40 min",
    summary:
      "Mid-Sussex rapid fitting covering Haywards Heath, Burgess Hill, Cuckfield, and Hassocks commuter car parks.",
    landmarks: ["Victoria Business Park", "Bolnore Village", "A23 Hickstead", "Lindfield"],
    mapX: 352,
    mapY: 136,
    labelAbove: false,
  },
  {
    id: "lewes",
    name: "Lewes & Uckfield",
    shortName: "Lewes",
    county: "East Sussex",
    postcodes: ["BN7", "BN8", "TN22"],
    corridors: ["A27", "A26"],
    avgEta: "30–45 min",
    summary:
      "Covering historic Lewes town, A27 Southerham & Falmer corridor, Ringmer, and A26 Uckfield commuters.",
    landmarks: ["A27 Falmer", "Lewes Station", "Ashcombe Roundabout", "Uckfield"],
    mapX: 388,
    mapY: 218,
    labelAbove: true,
  },
  {
    id: "eastbourne",
    name: "Eastbourne & Polegate",
    shortName: "Eastbourne",
    county: "East Sussex",
    postcodes: ["BN20", "BN21", "BN22", "BN23", "BN26"],
    corridors: ["A27", "A259", "A22"],
    avgEta: "35–50 min",
    summary:
      "Full coastal & Sovereign Harbour mobile tyre services, plus A27 Polegate and Hailsham roadside assistance.",
    landmarks: ["Sovereign Harbour", "Beachy Head Road", "A27 Polegate", "Willingdon"],
    mapX: 474,
    mapY: 246,
    labelAbove: false,
  },
  {
    id: "hastings",
    name: "Hastings & Bexhill",
    shortName: "Hastings",
    county: "East Sussex",
    postcodes: ["TN34", "TN35", "TN37", "TN38", "TN39", "TN40"],
    corridors: ["A259", "A21"],
    avgEta: "40–55 min",
    summary:
      "Emergency & scheduled tyre replacement across Hastings, St Leonards-on-Sea, Bexhill-on-Sea, and Battle.",
    landmarks: ["St Leonards", "Bexhill Ravenside", "A21 Silverhill", "Hastings Old Town"],
    mapX: 562,
    mapY: 218,
    labelAbove: true,
  },
  {
    id: "chichester",
    name: "Chichester & Arundel",
    shortName: "Chichester",
    county: "West Sussex",
    postcodes: ["PO18", "PO19", "PO20", "BN18"],
    corridors: ["A27", "A29"],
    avgEta: "35–50 min",
    summary:
      "West Sussex coverage from Arundel and Fontwell through to Chichester bypass and Goodwood.",
    landmarks: ["Chichester Bypass", "Goodwood", "Arundel Castle", "Portfield"],
    mapX: 72,
    mapY: 232,
    labelAbove: true,
  },
  {
    id: "bognor-regis",
    name: "Bognor Regis & Littlehampton",
    shortName: "Bognor Regis",
    county: "West Sussex",
    postcodes: ["PO21", "PO22", "BN16", "BN17"],
    corridors: ["A259", "A27"],
    avgEta: "35–45 min",
    summary:
      "Same-day driveway and seafront tyre fitting across Bognor Regis, Felpham, Rustington, and Littlehampton.",
    landmarks: ["Felpham", "Littlehampton Harbour", "Rustington", "A259 Flansham"],
    mapX: 134,
    mapY: 256,
    labelAbove: false,
  },
]

export const corridorEtas: CorridorEta[] = [
  {
    road: "A27",
    route: "Chichester ↔ Worthing ↔ Brighton ↔ Lewes ↔ Eastbourne",
    avgArrival: "25–40 min",
    coverageNote: "Fast coastal dispatch from Goring-by-Sea (BN12) along the A27",
  },
  {
    road: "A23",
    route: "Gatwick / Crawley ↔ Haywards Heath ↔ Brighton",
    avgArrival: "30–45 min",
    coverageNote: "Includes Pease Pottage, Bolney, Hickstead & Patcham",
  },
  {
    road: "A24",
    route: "Horsham ↔ Washington ↔ Worthing",
    avgArrival: "35–45 min",
    coverageNote: "Full coverage across Findon Valley & Broadbridge Heath",
  },
  {
    road: "A259",
    route: "Bognor Regis ↔ Brighton Marina ↔ Newhaven ↔ Hastings",
    avgArrival: "30–50 min",
    coverageNote: "Coastal commuter & seafront parking support",
  },
  {
    road: "A26",
    route: "Newhaven ↔ Lewes ↔ Uckfield",
    avgArrival: "35–50 min",
    coverageNote: "Rural lane & village roadside dispatch available 24/7",
  },
]

/**
 * Matches a UK postcode prefix (e.g. "BN1 4AA" or "RH10") to the nearest Sussex dispatch hub.
 */
export function lookupSussexPostcode(rawInput: string): SussexArea | null {
  const cleaned = rawInput.trim().toUpperCase().replace(/\s+/g, "")
  if (!cleaned) return null

  // Match longer prefixes first (e.g. BN41 before BN4 / BN1)
  const matches: Array<{ area: SussexArea; prefixLen: number }> = []
  for (const area of sussexAreas) {
    for (const prefix of area.postcodes) {
      if (cleaned.startsWith(prefix)) {
        matches.push({ area, prefixLen: prefix.length })
      }
    }
  }

  if (matches.length === 0) return null
  matches.sort((a, b) => b.prefixLen - a.prefixLen)
  return matches[0].area
}
