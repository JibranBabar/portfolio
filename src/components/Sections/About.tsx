import classNames from "classnames";
import Image from "next/image";
import { FC, memo } from "react";

import { aboutData, SectionId } from "../../data/data";
import Section from "../Layout/Section";

const About: FC = memo(() => {
  const { profileImageSrc, description, aboutItems } = aboutData;
  return (
    <Section
      className="relative overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-900"
      sectionId={SectionId.About}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/4 -translate-y-1/4 rounded-full bg-orange-500/10 blur-[80px]"
      />
      <div
        className={classNames("relative grid grid-cols-1 gap-y-10", {
          "md:grid-cols-4": !!profileImageSrc,
          "gap-x-10": !!profileImageSrc,
        })}
      >
        {!!profileImageSrc && (
          <div className="col-span-1 flex justify-center md:justify-start">
            <div className="relative h-36 w-36 md:h-52 md:w-52">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-orange-400/60 to-sky-500/40 opacity-80 blur-sm" />
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 shadow-card ring-1 ring-white/10">
                <Image
                  alt="Muhammad Jibran Babar"
                  className="h-full w-full object-cover"
                  src={profileImageSrc}
                />
              </div>
            </div>
          </div>
        )}
        <div
          className={classNames("col-span-1 flex flex-col gap-y-8", {
            "md:col-span-3": !!profileImageSrc,
          })}
        >
          <div className="flex flex-col gap-y-3">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-orange-300/90">
              Profile
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About me
            </h2>
            <p className="prose prose-sm max-w-none leading-relaxed text-neutral-300 prose-invert sm:prose-base">
              {description}
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {aboutItems.map(({ label, text, Icon }, idx) => (
              <li
                className="col-span-1 flex flex-col gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition hover:border-white/15 hover:bg-white/[0.06] sm:flex-row sm:items-start sm:gap-x-3"
                key={idx}
              >
                <div className="flex shrink-0 items-center gap-x-2 text-orange-300">
                  {Icon && <Icon className="h-5 w-5" />}
                  <span className="text-sm font-bold text-white">{label}</span>
                </div>
                <span className="text-sm text-neutral-300 sm:pt-0.5">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
});

About.displayName = "About";
export default About;
