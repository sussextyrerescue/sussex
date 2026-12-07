"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { WhatsappIcon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  PrecisionWheelSvg,
  type TyreCalloutPart,
} from "@/components/vectors/precision-wheel-svg"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

interface DecoderItem {
  id: Exclude<TyreCalloutPart, null>
  code: string
  label: string
  meaning: string
  tip: string
}

const decoderParts: DecoderItem[] = [
  {
    id: "width",
    code: "225",
    label: "Tyre Width (mm)",
    meaning: "225 millimetres across the tread from sidewall to sidewall.",
    tip: "Must match your vehicle's approved wheel width to prevent rubbing or MOT failure.",
  },
  {
    id: "profile",
    code: "45",
    label: "Aspect Ratio (%)",
    meaning: "Sidewall height equals 45% of the tyre's width.",
    tip: "Lower numbers give sharper cornering; higher numbers cushion Sussex potholes.",
  },
  {
    id: "rim",
    code: "R17",
    label: "Radial & Rim Size",
    meaning: "Radial construction designed for a 17-inch alloy or steel wheel.",
    tip: "This number must match your wheel diameter exactly — 16, 17, 18, 19, or 20 inch.",
  },
  {
    id: "speed",
    code: "94W",
    label: "Load & Speed Rating",
    meaning: "94 = 670 kg max load per tyre; W = rated up to 168 mph.",
    tip: "EVs and vans often require XL (Extra Load) or C-rated tyres — never fit below OEM rating.",
  },
]

/**
 * Interactive sidewall code decoder synced with the PrecisionWheelSvg diagram.
 */
export function TyreSizeDecoder() {
  const [activePart, setActivePart] =
    React.useState<Exclude<TyreCalloutPart, null>>("width")

  const current =
    decoderParts.find((part) => part.id === activePart) ?? decoderParts[0]

  return (
    <section className="border-y bg-secondary/45 py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Interactive Sidewall Guide
            </span>
            <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
              How to Read Your Tyre Size Before Booking
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Tap any part of the sidewall code below to inspect it on the wheel
              diagram — or simply snap a photo on WhatsApp and we will read it
              for you.
            </p>
          </div>

          {/* Interactive Code Selector */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-card p-3 shadow-2xs">
            {decoderParts.map((item) => {
              const selected = item.id === activePart
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePart(item.id)}
                  className={cn(
                    "rounded-xl px-4 py-2 font-mono text-lg font-extrabold tracking-wider transition-all",
                    selected
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted text-foreground hover:bg-accent"
                  )}
                >
                  {item.code}
                </button>
              )
            })}
            <Badge className="ml-auto bg-signal text-signal-foreground font-mono text-xs font-bold">
              XL / EV Ready
            </Badge>
          </div>

          <Card className="border-primary/25 bg-card">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-heading text-xl font-bold uppercase">
                  {current.label}
                </CardTitle>
                <Badge variant="outline" className="font-mono font-bold">
                  {current.code}
                </Badge>
              </div>
              <CardDescription className="text-foreground/90">
                {current.meaning}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Fitter Tip:</strong>{" "}
                {current.tip}
              </p>
              <div>
                <Button
                  size="sm"
                  className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
                  render={
                    <a
                      href={siteConfig.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  nativeButton={false}
                >
                  <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
                  Send Tyre Photo on WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6 lg:col-span-6">
          <PrecisionWheelSvg highlightPart={activePart} showCallouts />
        </div>
      </div>
    </section>
  )
}
