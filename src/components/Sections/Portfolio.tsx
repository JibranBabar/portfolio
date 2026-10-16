import { ArrowTopRightOnSquareIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import Image from "next/image";
import {
  FC,
  memo,
  MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { getIsMobile } from "../../config";
import { CONTACT_INBOX_EMAIL, portfolioItems, SectionId } from "../../data/data";
import { PortfolioItem } from "../../data/dataDef";
import useDetectOutsideClick from "../../hooks/useDetectOutsideClick";
import { shouldOpenExternally } from "../../utils/externalLink";
import Section from "../Layout/Section";

const Portfolio: FC = memo(() => {
  const mobileProjects = portfolioItems.filter(
    (item) => item.projectType === "mobile",
  );
  const websiteProjects = portfolioItems.filter(
    (item) => item.projectType === "website",
  );

  return (
    <Section
      className="relative border-t border-white/5 bg-gradient-to-b from-neutral-900 to-neutral-800"
      sectionId={SectionId.Portfolio}
    >
      <div className="flex animate-fade-up flex-col gap-y-10">
        <div className="flex flex-col items-center gap-y-3 text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-orange-300/90">
            Portfolio
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected work
          </h2>
        </div>
        <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-neutral-400 sm:text-base">
          Live products and client work. Private or NDA projects link to a demo
          request email—happy to walk through details under NDA.
        </p>
        <div className="flex flex-col gap-y-8">
          <PortfolioGroup items={websiteProjects} title="Websites & platforms" />
          <PortfolioGroup items={mobileProjects} title="Mobile apps" />
        </div>
      </div>
    </Section>
  );
});

Portfolio.displayName = "Portfolio";
export default Portfolio;

const PortfolioGroup: FC<{ title: string; items: PortfolioItem[] }> = memo(
  ({ title, items }) => {
    if (!items.length) {
      return null;
    }

    return (
      <div className="flex flex-col gap-y-4">
        <h3 className="text-center font-display text-lg font-semibold tracking-tight text-neutral-100 sm:text-xl">
          {title}
        </h3>
        <div className="w-full columns-2 md:columns-3 lg:columns-4">
          {items.map((item, index) => {
            const { title: itemTitle, image } = item;
            return (
              <div className="pb-6" key={`${itemTitle}-${index}`}>
                <div
                  className={classNames(
                    "group relative h-max w-full overflow-hidden rounded-xl border border-white/10 shadow-card ring-1 ring-black/20 transition duration-300 hover:-translate-y-1 hover:border-orange-400/30 hover:shadow-glow",
                  )}
                >
                  <Image
                    alt={itemTitle}
                    className="h-full w-full transition duration-500 ease-out group-hover:scale-[1.03]"
                    placeholder="blur"
                    src={image}
                  />
                  <ItemOverlay item={item} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

PortfolioGroup.displayName = "PortfolioGroup";

const ItemOverlay: FC<{ item: PortfolioItem }> = memo(
  ({ item: { url, title, description, tech } }) => {
    const hasExternalProjectUrl = shouldOpenExternally(url);
    const demoMailto = useMemo(() => {
      const subject = `Demo request: ${title}`;
      const body = `Hi Jibran,\n\nI'd like a walkthrough of ${title}.\n\nThanks`;
      return `mailto:${CONTACT_INBOX_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }, [title]);
    const href = hasExternalProjectUrl ? url : demoMailto;

    const [mobile, setMobile] = useState(false);
    const [showOverlay, setShowOverlay] = useState(false);
    const linkRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
      if (getIsMobile()) {
        setMobile(true);
      }
    }, []);
    useDetectOutsideClick(linkRef, () => setShowOverlay(false));

    const handleItemClick = useCallback(
      (event: MouseEvent<HTMLAnchorElement>) => {
        if (mobile && !showOverlay) {
          event.preventDefault();
          setShowOverlay((previous) => !previous);
        }
      },
      [mobile, showOverlay],
    );

    return (
      <a
        aria-label={
          hasExternalProjectUrl
            ? `Open project: ${title}`
            : `Request demo: ${title}`
        }
        className={classNames(
          "absolute inset-0 h-full w-full bg-gray-900 transition-all duration-300",
          { "opacity-0 hover:opacity-90": !mobile },
          showOverlay ? "opacity-90" : "opacity-0",
        )}
        href={href}
        onClick={handleItemClick}
        ref={linkRef}
        rel={hasExternalProjectUrl ? "noopener noreferrer" : undefined}
        target={hasExternalProjectUrl ? "_blank" : undefined}
      >
        <div className="relative flex h-full w-full flex-col justify-between gap-2 p-4">
          <div className="flex flex-col gap-y-2 overflow-y-auto overscroll-contain">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-bold text-white">{title}</h2>
              {hasExternalProjectUrl ? (
                <span className="shrink-0 rounded-full bg-orange-500/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                  Live
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-200">
                  Demo
                </span>
              )}
            </div>
            <p className="text-xs text-white sm:text-sm">{description}</p>
            {tech?.length ? (
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {tech.map((tag) => (
                  <li
                    className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] text-neutral-100 sm:text-xs"
                    key={tag}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {hasExternalProjectUrl ? (
            <ArrowTopRightOnSquareIcon className="absolute bottom-2 right-2 h-4 w-4 shrink-0 text-white" />
          ) : (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 text-[10px] font-medium text-orange-200 sm:text-xs">
              <EnvelopeIcon className="h-3.5 w-3.5" />
              Request demo
            </span>
          )}
        </div>
      </a>
    );
  },
);

ItemOverlay.displayName = "ItemOverlay";
