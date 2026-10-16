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
        className={classNames(
          "relative grid grid-cols-1 gap-y-10 animate-fade-up",
          {
            "md:grid-cols-4": !!profileImageSrc,
            "gap-x-10": !!profileImageSrc,
          },
        )}
      >
        {!!profileImageSrc && (
          <div className="col-span-1 flex justify-center md:justify-start">
            <div className="relative h-36 w-36 overflow-hidden rounded-2xl ring-1 ring-white/15 md:h-52 md:w-52">
              <Image
                alt="Muhammad Jibran Babar"
                className="h-full w-full object-cover"
                src={profileImageSrc}
              />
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
          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {aboutItems.map(({ label, text, Icon }, idx) => (
              <li
                className="col-span-1 flex items-start gap-x-3 border-l border-orange-400/40 pl-3"
                key={idx}
              >
                {Icon ? (
                  <Icon
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange-300"
                  />
                ) : null}
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-sm font-bold text-white">{label}</span>
                  <span className="text-sm text-neutral-300">{text}</span>
                </div>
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
