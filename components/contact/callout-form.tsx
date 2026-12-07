"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { tyreServices } from "@/lib/data/services"
import { buildWhatsappUrl, siteConfig } from "@/lib/site-config"

type UrgencyMode = "emergency" | "today" | "scheduled"

const serviceSelectItems = [
  { label: "Select service needed", value: null },
  ...tyreServices.map((s) => ({ label: s.title, value: s.id })),
]

/**
 * Practical quote builder that prepares a ready-to-send WhatsApp message for 07883 095002.
 */
export function CalloutForm() {
  const searchParams = useSearchParams()

  const [urgency, setUrgency] = React.useState<UrgencyMode>("today")
  const [name, setName] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [locationText, setLocationText] = React.useState(
    () => searchParams.get("postcode") ?? ""
  )
  const [vrm, setVrm] = React.useState(() => searchParams.get("vrm") ?? "")
  const [tyreSize, setTyreSize] = React.useState(
    () => searchParams.get("size") ?? ""
  )
  const [serviceId, setServiceId] = React.useState<string | null>(() => {
    const param = searchParams.get("service")
    return tyreServices.some((s) => s.id === param) ? param : "mobile-fitting"
  })
  const [notes, setNotes] = React.useState("")
  const [errors, setErrors] = React.useState<Record<string, boolean>>({})
  const [readyToSend, setReadyToSend] = React.useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors: Record<string, boolean> = {}
    if (!name.trim()) nextErrors.name = true
    if (!phone.trim()) nextErrors.phone = true
    if (!locationText.trim()) nextErrors.locationText = true

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setReadyToSend(true)
  }

  const whatsappSummaryHref = React.useMemo(() => {
    const selectedService =
      tyreServices.find((s) => s.id === serviceId)?.title ?? "Mobile Tyre Fitting"
    const urgencyLabel =
      urgency === "emergency"
        ? "Emergency 24/7 ASAP"
        : urgency === "today"
          ? "Same-Day Fitting"
          : "Scheduled Slot"

    const summary = [
      `Hi, I need ${selectedService} (${urgencyLabel}).`,
      `Name: ${name || "Driver"}`,
      `Phone: ${phone || "Not provided"}`,
      `Location/Postcode: ${locationText.toUpperCase() || "Sussex"}`,
      vrm ? `Reg: ${vrm.toUpperCase()}` : null,
      tyreSize ? `Tyre Size: ${tyreSize}` : null,
      notes ? `Details: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n")

    return buildWhatsappUrl(summary)
  }, [name, phone, locationText, serviceId, urgency, vrm, tyreSize, notes])

  if (readyToSend) {
    return (
      <Card className="border-primary/30 bg-card shadow-md">
        <CardHeader className="border-b pb-5">
          <div className="flex items-center justify-between gap-2">
            <Badge className="bg-whatsapp font-mono text-xs font-bold text-whatsapp-foreground">
              Message Ready
            </Badge>
            <span className="font-mono text-xs font-semibold text-muted-foreground">
              WhatsApp: {siteConfig.whatsappDisplay}
            </span>
          </div>
          <CardTitle className="font-heading text-3xl font-extrabold tracking-tight uppercase">
            Send Your Tyre Details Now
          </CardTitle>
          <CardDescription>
            Tap the WhatsApp button below to send your details straight to{" "}
            <strong className="text-foreground">{siteConfig.phoneDisplay}</strong>{" "}
            — or call directly for urgent roadside help.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-5 pt-5">
          <Alert className="border-primary/25 bg-accent/50">
            <HugeiconsIcon
              icon={CheckmarkCircle02Icon}
              className="text-primary"
            />
            <AlertTitle className="font-heading text-base font-bold uppercase">
              Pre-Filled Job Summary Ready
            </AlertTitle>
            <AlertDescription>
              Tap below to send this directly in WhatsApp — you can also attach
              a photo of your tyre sidewall once the chat opens.
            </AlertDescription>
          </Alert>

          <div className="grid gap-3 rounded-2xl border bg-secondary/40 p-4 text-sm sm:grid-cols-2">
            <div>
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Driver
              </span>
              <p className="font-semibold text-foreground">
                {name} ({phone})
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Location / Postcode
              </span>
              <p className="font-mono font-bold text-primary">
                {locationText.toUpperCase()}
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Service
              </span>
              <p className="font-medium text-foreground">
                {tyreServices.find((s) => s.id === serviceId)?.title ??
                  "Mobile Tyre Fitting"}
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Reg / Tyre Size
              </span>
              <p className="font-mono text-foreground">
                {[vrm ? vrm.toUpperCase() : null, tyreSize || null]
                  .filter(Boolean)
                  .join(" • ") || "Send photo in WhatsApp"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-whatsapp font-semibold text-whatsapp-foreground hover:bg-whatsapp/90"
              render={
                <a
                  href={whatsappSummaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
            >
              <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
              Open &amp; Send on WhatsApp
            </Button>
            <Button
              size="lg"
              className="font-mono font-bold"
              render={<a href={siteConfig.phoneHref} />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
              Call {siteConfig.phoneDisplay}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setReadyToSend(false)}
            >
              Edit Details
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/80 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary" className="font-mono text-xs uppercase">
            Instant WhatsApp Quote Builder
          </Badge>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
            <HugeiconsIcon icon={Clock01Icon} className="size-3.5" />
            Open 24/7
          </span>
        </div>
        <CardTitle className="font-heading text-2xl font-extrabold tracking-tight uppercase sm:text-3xl">
          Send Your Tyre &amp; Location Details
        </CardTitle>
        <CardDescription>
          Fill in a few quick details to prepare a ready-to-send WhatsApp
          message directly to {siteConfig.whatsappDisplay}.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          <FieldGroup>
            <Field>
              <FieldLabel>How Soon Do You Need Help?</FieldLabel>
              <ToggleGroup
                variant="outline"
                value={[urgency]}
                onValueChange={(vals) => {
                  const next = vals[vals.length - 1] as UrgencyMode | undefined
                  if (next) setUrgency(next)
                }}
                className="w-full flex-wrap"
              >
                <ToggleGroupItem value="emergency" className="flex-1">
                  Emergency ASAP
                </ToggleGroupItem>
                <ToggleGroupItem value="today" className="flex-1">
                  Same-Day Slot
                </ToggleGroupItem>
                <ToggleGroupItem value="scheduled" className="flex-1">
                  Book Ahead
                </ToggleGroupItem>
              </ToggleGroup>
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={errors.name ? "true" : undefined}>
                <FieldLabel htmlFor="contact-name">Your Name *</FieldLabel>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((p) => ({ ...p, name: false }))
                  }}
                  aria-invalid={errors.name || undefined}
                  placeholder="e.g. James Bennett"
                  className="h-10"
                />
                {errors.name && (
                  <FieldDescription className="text-destructive">
                    Please enter your name.
                  </FieldDescription>
                )}
              </Field>

              <Field data-invalid={errors.phone ? "true" : undefined}>
                <FieldLabel htmlFor="contact-phone">
                  Your Mobile Number *
                </FieldLabel>
                <Input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value)
                    if (errors.phone) setErrors((p) => ({ ...p, phone: false }))
                  }}
                  aria-invalid={errors.phone || undefined}
                  placeholder="e.g. 07700 900123"
                  className="h-10 font-mono"
                />
                {errors.phone && (
                  <FieldDescription className="text-destructive">
                    Please enter your phone number.
                  </FieldDescription>
                )}
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={errors.locationText ? "true" : undefined}>
                <FieldLabel htmlFor="contact-location">
                  Town or Postcode *
                </FieldLabel>
                <Input
                  id="contact-location"
                  value={locationText}
                  onChange={(e) => {
                    setLocationText(e.target.value.toUpperCase())
                    if (errors.locationText)
                      setErrors((p) => ({ ...p, locationText: false }))
                  }}
                  aria-invalid={errors.locationText || undefined}
                  placeholder="e.g. BN12 4NW or Worthing"
                  className="h-10 font-mono uppercase tracking-wider"
                />
                {errors.locationText && (
                  <FieldDescription className="text-destructive">
                    Enter your town or postcode.
                  </FieldDescription>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="contact-service">Service Needed</FieldLabel>
                <Select
                  items={serviceSelectItems}
                  value={serviceId}
                  onValueChange={(val) => setServiceId(val)}
                >
                  <SelectTrigger id="contact-service" className="h-10 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {serviceSelectItems.map((item) => (
                        <SelectItem
                          key={item.value ?? "placeholder"}
                          value={item.value}
                        >
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="contact-vrm">
                  Vehicle Reg (Optional)
                </FieldLabel>
                <Input
                  id="contact-vrm"
                  value={vrm}
                  onChange={(e) => setVrm(e.target.value.toUpperCase())}
                  placeholder="e.g. AB21 XYZ"
                  className="h-10 bg-signal/20 font-mono font-bold uppercase tracking-widest placeholder:font-normal placeholder:tracking-normal"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="contact-size">
                  Tyre Size (Optional)
                </FieldLabel>
                <Input
                  id="contact-size"
                  value={tyreSize}
                  onChange={(e) => setTyreSize(e.target.value)}
                  placeholder="e.g. 225/45 R17 94W"
                  className="h-10 font-mono"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="contact-notes">
                Notes (e.g. Flat Front-Left / Driveway / Roadside)
              </FieldLabel>
              <Textarea
                id="contact-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Front-left puncture on driveway in Goring-by-Sea, or stuck on A27."
              />
              <FieldDescription>
                For urgent breakdowns, calling{" "}
                <a
                  href={siteConfig.phoneHref}
                  className="font-mono font-semibold text-primary hover:underline"
                >
                  {siteConfig.phoneDisplay}
                </a>{" "}
                is always quickest.
              </FieldDescription>
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            size="lg"
            className="h-11 w-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 sm:w-auto"
          >
            <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
            Prepare WhatsApp Quote Message
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
