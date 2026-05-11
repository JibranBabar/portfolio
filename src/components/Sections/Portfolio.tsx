import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import Image from "next/image";
import {
  FC,
  memo,
  MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { isMobile } from "../../config";
import { portfolioItems, SectionId } from "../../data/data";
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
    <Section className="bg-neutral-800" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-8">
        <h2 className="self-center text-center text-xl font-bold text-white sm:text-2xl">
          Selected work
        </h2>
        <p className="mx-auto max-w-2xl text-center text-sm text-neutral-400">
          Live products and client work; entries without a public link include a
          short summary—full case studies and demos are available on request.
        </p>
        <div className="flex flex-col gap-y-8">
          <PortfolioGroup items={mobileProjects} title="Mobile Apps" />
          <PortfolioGroup items={websiteProjects} title="Websites" />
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
        <h3 className="text-center text-lg font-semibold text-neutral-200 sm:text-xl">
          {title}
        </h3>
        <div className="w-full columns-2 md:columns-3 lg:columns-4">
          {items.map((item, index) => {
            const { title: itemTitle, image } = item;
            return (
              <div className="pb-6" key={`${itemTitle}-${index}`}>
                <div
                  className={classNames(
                    "relative h-max w-full overflow-hidden rounded-lg shadow-lg shadow-black/30 lg:shadow-xl",
                  )}
                >
                  <Image
                    alt={itemTitle}
                    className="h-full w-full"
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
  ({ item: { url, title, description } }) => {
    const hasExternalProjectUrl = shouldOpenExternally(url);
    const [mobile, setMobile] = useState(false);
    const [showOverlay, setShowOverlay] = useState(false);
    const linkRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
      // Avoid hydration styling errors by setting mobile in useEffect
      if (isMobile) {
        setMobile(true);
      }
    }, []);
    useDetectOutsideClick(linkRef, () => setShowOverlay(false));

    const handleItemClick = useCallback(
      (event: MouseEvent<HTMLAnchorElement>) => {
        if (mobile && !showOverlay) {
          event.preventDefault();
          setShowOverlay((previous) => !previous);
          return;
        }
        if (!hasExternalProjectUrl) {
          event.preventDefault();
        }
      },
      [mobile, showOverlay, hasExternalProjectUrl],
    );

    return (
      <a
        aria-label={
          hasExternalProjectUrl
            ? `Open project: ${title}`
            : `${title} (link coming soon)`
        }
        className={classNames(
          "absolute inset-0 h-full w-full  bg-gray-900 transition-all duration-300",
          { "opacity-0 hover:opacity-80": !mobile },
          showOverlay ? "opacity-80" : "opacity-0",
        )}
        href={hasExternalProjectUrl ? url : "#"}
        onClick={handleItemClick}
        ref={linkRef}
        rel={hasExternalProjectUrl ? "noopener noreferrer" : undefined}
        target={hasExternalProjectUrl ? "_blank" : undefined}
      >
        <div className="relative h-full w-full p-4">
          <div className="flex h-full w-full flex-col gap-y-2 overflow-y-auto overscroll-contain">
            <h2 className="text-center font-bold text-white opacity-100">
              {title}
            </h2>
            <p className="text-xs text-white opacity-100 sm:text-sm">
              {description}
            </p>
          </div>
          {hasExternalProjectUrl ? (
            <ArrowTopRightOnSquareIcon className="absolute bottom-1 right-1 h-4 w-4 shrink-0 text-white sm:bottom-2 sm:right-2" />
          ) : null}
        </div>
      </a>
    );
  },
);

ItemOverlay.displayName = "ItemOverlay";
