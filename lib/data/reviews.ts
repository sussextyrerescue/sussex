export interface CustomerReview {
  id: string
  name: string
  initials: string
  location: string
  timeAgo: string
  serviceTag: string
  rating: number
  quote: string
}

/**
 * Customer reviews displayed in the homepage carousel.
 */
export const customerReviews: CustomerReview[] = [
  {
    id: "rev-1",
    name: "James Fletcher",
    initials: "JF",
    location: "Worthing",
    timeAgo: "1 week ago",
    serviceTag: "Flat Tyre Callout",
    rating: 5,
    quote:
      "Came out to me at 7:30am when I walked out to a completely flat front tyre before work. Sent a quick pic of the tyre size on WhatsApp, got a fair price straight away and he had me back on the road in under 40 mins. Proper lifesaver.",
  },
  {
    id: "rev-2",
    name: "Sarah Mitchell",
    initials: "SM",
    location: "Brighton",
    timeAgo: "2 weeks ago",
    serviceTag: "Puncture Repair",
    rating: 5,
    quote:
      "Picked up a screw in my rear tyre and thought I'd need a whole new one. He took the wheel off, checked it properly and repaired the puncture on my driveway instead. Really honest bloke, didn't try to upsell me at all.",
  },
  {
    id: "rev-3",
    name: "Dave Bennett",
    initials: "DB",
    location: "Worthing",
    timeAgo: "3 weeks ago",
    serviceTag: "Emergency Van Tyre",
    rating: 5,
    quote:
      "Had a blowout on the work van late evening. Was dreading waiting hours for recovery but he turned up in about 35 mins with a matching heavy-duty tyre and balanced it in the van. Sorted.",
  },
  {
    id: "rev-4",
    name: "Priya Patel",
    initials: "PP",
    location: "Horsham",
    timeAgo: "1 month ago",
    serviceTag: "Locking Nut Removal",
    rating: 5,
    quote:
      "Lost my locking wheel nut key and two garages told me I'd have to get the car recovered to them. He got the nut off cleanly without scratching my alloy and fitted the new tyre at the same time.",
  },
  {
    id: "rev-5",
    name: "Tom Gallagher",
    initials: "TG",
    location: "Littlehampton",
    timeAgo: "1 month ago",
    serviceTag: "2x Front Tyres",
    rating: 5,
    quote:
      "Easy from start to finish. Messaged in the morning, fitted two new tyres outside my house while I was on a work call. Price was actually decent compared to local depots and zero hassle.",
  },
  {
    id: "rev-6",
    name: "Laura Stevens",
    initials: "LS",
    location: "Chichester",
    timeAgo: "2 months ago",
    serviceTag: "Slow Puncture / Valve",
    rating: 5,
    quote:
      "Tyre kept going soft every couple of days. Turned out to be a split rubber valve rather than the tyre itself. Replaced the valve, balanced the wheel and checked the other three tyres too. Brilliant service.",
  },
  {
    id: "rev-7",
    name: "Samir Khan",
    initials: "SK",
    location: "Crawley",
    timeAgo: "2 months ago",
    serviceTag: "Late Night Callout",
    rating: 5,
    quote:
      "Hit a nasty pothole on the way home at 11pm and split the sidewall. Answered the phone straight away and got out to me quickly. Friendly, tidy work and fair callout price for that time of night.",
  },
  {
    id: "rev-8",
    name: "Ben Collins",
    initials: "BC",
    location: "Eastbourne",
    timeAgo: "3 months ago",
    serviceTag: "Home Tyre Fitting",
    rating: 5,
    quote:
      "Second time using Sussex Rapid Tyre Rescue now. Always punctual, polite and leaves everything spotless. Much easier than sitting around in a garage waiting room.",
  },
]
