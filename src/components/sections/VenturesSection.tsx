"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Globe, Instagram } from "lucide-react";
import Image from "next/image";
import { ventures } from "@/data/ventures";
import { useTranslation } from "@/hooks/useTranslation";

export const VenturesSection = () => {
  const { t } = useTranslation();

  return (
    <section
      id="ventures"
      className="relative py-16 md:py-32 overflow-hidden bg-background border-t border-border"
    >
      <div className="max-container">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-12 md:mb-20">
          <div className="flex flex-col gap-8 max-w-3xl">
            <div className="text-label text-accent font-bold uppercase tracking-widest">
              {t.ventures.badge}
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-[1.1] tracking-tighter">
              {t.ventures.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
              {t.ventures.description}
            </p>
          </div>
          <div className="text-meta opacity-60 text-right uppercase tracking-[0.5em] hidden lg:block">
            Independent <br /> Built_From_Scratch
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border border border-border">
          {ventures.map((venture, index) => {
            const copy = t.ventures[venture.key];

            return (
              <motion.article
                key={venture.key}
                initial={{
                  opacity: 0,
                  y:
                    typeof window !== "undefined" && window.innerWidth < 768
                      ? 0
                      : 20,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group bg-background p-8 md:p-12 flex flex-col justify-between gap-10 hover:bg-muted/20 transition-colors duration-500 relative"
              >
                <div className="flex flex-col gap-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent font-bold">
                        {copy.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-border text-[9px] font-mono uppercase tracking-[0.2em] text-foreground/80">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                          aria-hidden="true"
                        />
                        {t.ventures.statusActive}
                      </span>
                    </div>
                    <span
                      className="text-meta opacity-40 group-hover:opacity-100 transition-opacity font-mono"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex items-center gap-5">
                    {venture.image && (
                      <div className="relative w-16 h-16 md:w-20 md:h-20 bg-muted/20 border border-border overflow-hidden shrink-0">
                        <Image
                          src={venture.image}
                          alt={`${venture.name} logo`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-4xl md:text-5xl font-serif font-bold tracking-tighter text-foreground group-hover:text-accent transition-colors">
                        {venture.name}
                      </h3>
                      <div className="text-xs md:text-sm uppercase tracking-widest text-foreground/80 font-medium">
                        {copy.role}
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    {copy.description}
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono opacity-60 group-hover:opacity-100 transition-opacity"
                      >
                        /{tag.replace(/\s+/g, "_")}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-border/60 flex flex-wrap items-center gap-4">
                  <a
                    href={venture.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-border bg-background hover:border-accent hover:text-accent transition-colors text-[10px] font-mono uppercase tracking-[0.2em] font-bold"
                  >
                    <Globe size={13} aria-hidden="true" />
                    {venture.websiteLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    href={venture.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-border/60 text-muted-foreground hover:border-accent hover:text-accent transition-colors text-[10px] font-mono uppercase tracking-[0.2em]"
                  >
                    <Instagram size={13} aria-hidden="true" />
                    {venture.instagramHandle}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
