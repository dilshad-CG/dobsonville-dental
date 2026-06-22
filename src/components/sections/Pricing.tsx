"use client";

import { motion } from "framer-motion";
import { MessageCircle, BadgeCheck } from "lucide-react";
import { PRICING, whatsappHrefWith } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Pricing() {
  return (
    <section id="pricing" className="section bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Affordable Dental Prices"
          title="Transparent Pricing, No Hidden Costs"
          subtitle="We believe quality dental care should be accessible. Here's exactly what you'll pay — and we'll always confirm the cost before any treatment begins."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-12 grid gap-6 lg:grid-cols-2"
        >
          {PRICING.map((group) => {
            const span =
              group.title === "Extractions" ? "lg:row-span-2" : "";
            return (
              <motion.div
                key={group.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease },
                  },
                }}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-3xl border bg-white p-6 shadow-soft sm:p-8",
                  group.featured
                    ? "border-teal-200 ring-1 ring-teal-100"
                    : "border-slate-100",
                  span
                )}
              >
                {group.featured && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Most Booked
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon name={group.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-6 divide-y divide-slate-100">
                  {group.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <span className="text-sm text-slate-600">
                        {item.label}
                      </span>
                      <span className="shrink-0 rounded-lg bg-brand-50 px-2.5 py-1 font-display text-sm font-bold text-brand-700">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-xl font-bold">
              Not sure which treatment you need?
            </p>
            <p className="mt-1 text-sm text-white/70">
              Send us a message and we'll give you a clear, upfront quote — free
              of charge.
            </p>
          </div>
          <Button
            href={whatsappHrefWith(
              "Hello Dobsonville Dental Surgery, I would like a quote for dental treatment."
            )}
            variant="whatsapp"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full shrink-0 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Get Pricing On WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
