"use client";

import { Check, Crown } from "lucide-react";
import { CHECKOUT_URL, plan } from "@/lib/site";
import Reveal from "./Reveal";

export default function Pricing() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 lg:py-32">
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[140px]" />

      <div className="relative mx-auto max-w-2xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
              <Crown className="h-3.5 w-3.5" />
              Plan Elite
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Un solo plan, todo incluido
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/55">
              Sin niveles confusos ni letra chica. Pagás una vez por mes y
              tenés acceso completo al grupo Elite.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="group relative mt-12">
            <div className="absolute -inset-[2px] rounded-[1.75rem] bg-gradient-to-br from-gold via-brand-bright to-brand opacity-70 blur-[2px]" />
            <div className="relative rounded-[1.6rem] border border-white/10 bg-navy-900 p-8 sm:p-10">
              <div className="text-center">
                <p className="font-display text-lg font-bold text-white">
                  {plan.name}
                </p>
                <div className="mt-3 flex items-end justify-center gap-1">
                  <span className="font-display font-mono-num text-5xl font-extrabold text-white">
                    {plan.price}
                  </span>
                  <span className="pb-1.5 text-sm text-white/45">
                    ARS {plan.period}
                  </span>
                </div>
              </div>

              <ul className="mt-8 flex flex-col gap-3">
                {plan.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/70"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-4 text-base font-semibold text-white shadow-glow transition-all hover:scale-[1.01] hover:bg-brand-deep"
              >
                <Crown className="h-5 w-5 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                Sumarme al Elite por {plan.price}/mes
              </a>
              <p className="mt-4 text-center text-xs text-white/35">
                Pago mensual por Mercado Pago. Cancelás cuando quieras, sin
                permanencia. +18, apostá con responsabilidad.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
