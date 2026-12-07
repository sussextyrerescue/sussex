import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, ShieldCheck } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { tyreBrandTiers } from "@/lib/data/brands"

/**
 * Interactive tabbed showcase of Premium, Mid-Range, and Budget tyre brands carried.
 */
export function BrandsSection() {
  return (
    <section className="border-y bg-secondary/45 py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 text-center md:mx-auto md:max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Same-Day Tyre Stock
          </span>
          <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            Tyre Tiers for Every Vehicle &amp; Budget
          </h2>
          <p className="text-base text-muted-foreground">
            From wet-weather OEM performance tyres to dependable MOT-ready
            budget brands — all EU-labelled and fitted with a 12-month guarantee.
          </p>
        </div>

        <Tabs defaultValue="premium" className="w-full">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              {tyreBrandTiers.map((group) => (
                <TabsTrigger key={group.tier} value={group.tier}>
                  {group.label.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tyreBrandTiers.map((group) => (
            <TabsContent key={group.tier} value={group.tier} className="mt-6">
              <Card className="border-border/80">
                <CardHeader className="border-b pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <CardTitle className="font-heading text-2xl font-bold uppercase">
                        {group.label}
                      </CardTitle>
                      <CardDescription>{group.tagline}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="font-mono text-xs">
                      <HugeiconsIcon icon={ShieldCheck} data-icon="inline-start" />
                      {group.warrantyNote}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-5 pt-5">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.brands.map((brand) => (
                      <div
                        key={brand.name}
                        className="flex items-center justify-between rounded-2xl border bg-background px-4 py-3.5"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-heading text-lg font-bold uppercase tracking-tight">
                            {brand.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {brand.highlight}
                          </span>
                        </div>
                        <Badge
                          variant="outline"
                          className="border-primary/30 bg-accent/60 font-mono text-[11px] font-semibold text-accent-foreground"
                        >
                          {brand.wetGrip}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <p className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-4 text-primary"
                    />
                    <span>
                      <strong className="text-foreground">Best for:</strong>{" "}
                      {group.bestFor}
                    </span>
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
