import { ChevronDownIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import Image from "next/image";
import { FC, memo } from "react";

import { heroData, SectionId } from "../../data/data";
import Section from "../Layout/Section";
import Socials from "../Socials";

const Hero: FC = memo(() => {
  const { imageSrc, name, description, actions } = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex h-screen w-full items-center justify-center overflow-hidden">
        <Image
          alt=""
          className="absolute z-0 h-full w-full object-cover brightness-[0.45] saturate-[1.05]"
          placeholder="blur"
          priority
          src={imageSrc}
        />
        {/* Depth + color without hiding the photo */}
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-gradient-to-b from-neutral-950/75 via-neutral-950/55 to-orange-950/40"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[20%] top-1/4 z-[2] h-72 w-72 rounded-full bg-orange-500/25 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[10%] bottom-0 z-[2] h-96 w-96 rounded-full bg-sky-500/15 blur-[110px]"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[2] opacity-[0.07] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:3rem_3rem]"
        />
        <div className="z-10 mx-auto max-w-screen-xl px-4 lg:px-6">
          <div className="flex animate-fade-up flex-col items-center gap-y-7 rounded-2xl border border-white/10 bg-neutral-950/35 p-8 text-center shadow-card shadow-glow ring-1 ring-white/10 backdrop-blur-xl sm:p-10">
            <p className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-orange-200/95 sm:text-xs">
              Senior software engineer · Web &amp; mobile
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl lg:tracking-tighter">
              {name}
            </h1>
            <div className="max-w-2xl [&_.prose-sm]:leading-relaxed">
              {description}
            </div>
            <div className="flex gap-x-4 text-neutral-100">
              <Socials />
            </div>
            <div className="flex w-full flex-wrap justify-center gap-3">
              {actions.map(({ href, text, primary, Icon }) => (
                <a
                  className={classNames(
                    "flex gap-x-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 sm:text-base",
                    primary
                      ? "border border-orange-400/90 bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-400 focus-visible:ring-orange-400"
                      : "border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-white/40 hover:bg-white/10 focus-visible:ring-white/80",
                  )}
                  href={href}
                  key={text}
                >
                  {text}
                  {Icon && (
                    <Icon className="h-5 w-5 text-current sm:h-6 sm:w-6" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <a
            aria-label="Scroll to about section"
            className="animate-bounce-soft rounded-full border border-white/20 bg-white/90 p-1.5 text-neutral-900 shadow-lg shadow-black/20 backdrop-blur-sm transition hover:border-white hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:p-2"
            href={`/#${SectionId.About}`}
          >
            <ChevronDownIcon aria-hidden className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = "Hero";
export default Hero;
