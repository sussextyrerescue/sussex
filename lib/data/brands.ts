export interface TyreBrandTier {
  tier: "premium" | "midrange" | "budget"
  label: string
  tagline: string
  warrantyNote: string
  bestFor: string
  brands: Array<{
    name: string
    highlight: string
    wetGrip: string
  }>
}

export const tyreBrandTiers: TyreBrandTier[] = [
  {
    tier: "premium",
    label: "Premium OEM",
    tagline: "Maximum wet braking, acoustic comfort & long-distance mileage",
    warrantyNote: "Manufacturer & 12-month fitting guarantee",
    bestFor: "Motorway commuters, EVs, performance cars & wet Sussex coastal roads",
    brands: [
      { name: "Michelin", highlight: "Pilot Sport & Primacy", wetGrip: "A-Rated" },
      { name: "Continental", highlight: "SportContact & EcoContact", wetGrip: "A-Rated" },
      { name: "Pirelli", highlight: "P Zero & Scorpion EV", wetGrip: "A-Rated" },
      { name: "Bridgestone", highlight: "Turanza & Potenza", wetGrip: "A-Rated" },
      { name: "Goodyear", highlight: "Eagle F1 Asymmetric", wetGrip: "A-Rated" },
      { name: "Dunlop", highlight: "Sport Maxx RT2", wetGrip: "A-Rated" },
    ],
  },
  {
    tier: "midrange",
    label: "Mid-Range Value",
    tagline: "OEM-tested compound performance without flagship pricing",
    warrantyNote: "EU label certified + 12-month fitting guarantee",
    bestFor: "Family hatchbacks, SUVs & everyday Sussex commuters",
    brands: [
      { name: "Hankook", highlight: "Ventus Prime & iON EV", wetGrip: "A/B-Rated" },
      { name: "Falken", highlight: "Azenis & Ziex", wetGrip: "A/B-Rated" },
      { name: "Kumho", highlight: "Ecsta & Solus", wetGrip: "B-Rated" },
      { name: "Toyo", highlight: "Proxes Comfort", wetGrip: "B-Rated" },
      { name: "Avon", highlight: "UK-engineered ZV7", wetGrip: "A-Rated" },
      { name: "Nexen", highlight: "N'Fera Primus", wetGrip: "B-Rated" },
    ],
  },
  {
    tier: "budget",
    label: "Dependable Budget",
    tagline: "MOT-compliant, EU-approved tyres ready for immediate dispatch",
    warrantyNote: "Full UK safety & 12-month workmanship cover",
    bestFor: "City runarounds, lease returns & urgent single-tyre replacements",
    brands: [
      { name: "Landsail", highlight: "LS388 / Qirin 990", wetGrip: "B-Rated" },
      { name: "Churchill", highlight: "RCB / SUV Range", wetGrip: "B/C-Rated" },
      { name: "Davanti", highlight: "DX390 & DX640", wetGrip: "B-Rated" },
      { name: "Accelera", highlight: "Phi-R Performance", wetGrip: "C-Rated" },
      { name: "Hifly", highlight: "HF805 & Super2000 Van", wetGrip: "C-Rated" },
      { name: "Rapid", highlight: "P609 & Ecosaver", wetGrip: "C-Rated" },
    ],
  },
]
