import classNames from "classnames";
import Image from "next/image";
import {
  FC,
  memo,
  UIEventHandler,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { getIsApple, getIsMobile } from "../../config";
import { SectionId, testimonial } from "../../data/data";
import type { Testimonial as TestimonialEntry } from "../../data/dataDef";
import useInterval from "../../hooks/useInterval";
import useWindow from "../../hooks/useWindow";
import QuoteIcon from "../Icon/QuoteIcon";
import Section from "../Layout/Section";

const Testimonials: FC = memo(() => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollValue, setScrollValue] = useState(0);
  const [parallaxEnabled, setParallaxEnabled] = useState(false);

  const itemWidth = useRef(0);
  const scrollContainer = useRef<HTMLDivElement>(null);

  const { width } = useWindow();

  const { imageSrc, testimonials } = testimonial;

  const resolveSrc = useMemo(() => {
    if (!imageSrc) return undefined;
    return typeof imageSrc === "string" ? imageSrc : imageSrc.src;
  }, [imageSrc]);

  // Mobile iOS doesn't allow background-fixed elements
  useEffect(() => {
    setParallaxEnabled(!(getIsMobile() && getIsApple()));
  }, []);

  useEffect(() => {
    itemWidth.current = scrollContainer.current
      ? scrollContainer.current.offsetWidth
      : 0;
  }, [width]);

  useEffect(() => {
    const el = scrollContainer.current;
    const slideWidth = itemWidth.current;
    if (!el || slideWidth <= 0) {
      return;
    }
    const newIndex = Math.round(el.scrollLeft / slideWidth);
    if (!Number.isFinite(newIndex)) {
      return;
    }
    setActiveIndex(newIndex);
  }, [width, scrollValue]);

  const setTestimonial = useCallback(
    (index: number) => () => {
      if (scrollContainer !== null && scrollContainer.current !== null) {
        scrollContainer.current.scrollLeft = itemWidth.current * index;
      }
    },
    [],
  );
  const next = useCallback(() => {
    if (activeIndex + 1 === testimonials.length) {
      setTestimonial(0)();
    } else {
      setTestimonial(activeIndex + 1)();
    }
  }, [activeIndex, setTestimonial, testimonials.length]);

  const handleScroll = useCallback<UIEventHandler<HTMLDivElement>>((event) => {
    setScrollValue(event.currentTarget.scrollLeft);
  }, []);

  useInterval(next, 10000);

  // If no testimonials, don't render the section
  if (!testimonials.length) {
    return null;
  }

  return (
    <Section noPadding sectionId={SectionId.Testimonials}>
      <div
        className={classNames(
          "relative flex w-full items-center justify-center bg-cover bg-center px-4 py-16 md:py-24 lg:px-8",
          parallaxEnabled && "bg-fixed",
          { "bg-neutral-700": !imageSrc },
        )}
        style={imageSrc ? { backgroundImage: `url(${resolveSrc})` } : undefined}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/65 to-neutral-950/85"
        />
        <div className="relative z-10 w-full max-w-screen-md px-4 lg:px-0">
          <p className="mb-3 text-center font-display text-xs font-semibold uppercase tracking-[0.3em] text-orange-200/90">
            Social proof
          </p>
          <h2 className="font-display mb-6 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Recommendations
          </h2>
          <p className="mb-8 text-center text-sm leading-relaxed text-neutral-300 sm:text-base">
            Highlights from collaborators on cross-functional delivery (titles
            anonymized where agreements require it—full references available on
            request).
          </p>
          <div className="flex flex-col items-center gap-y-6 rounded-2xl border border-white/10 bg-neutral-950/50 p-6 shadow-card ring-1 ring-white/10 backdrop-blur-xl sm:p-8">
            <div
              className="no-scrollbar flex w-full touch-pan-x snap-x snap-mandatory gap-x-6 overflow-x-auto scroll-smooth"
              onScroll={handleScroll}
              ref={scrollContainer}
            >
              {testimonials.map((testimonial, index) => {
                const isActive = index === activeIndex;
                return (
                  <TestimonialCard
                    isActive={isActive}
                    key={`${testimonial.name}-${index}`}
                    testimonial={testimonial}
                  />
                );
              })}
            </div>
            <div className="flex gap-x-4" role="tablist" aria-label="Testimonials">
              {[...Array(testimonials.length)].map((_, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    aria-label={`Show recommendation ${index + 1}`}
                    aria-selected={isActive}
                    className={classNames(
                      "h-3 w-3 rounded-full transition-all duration-500 sm:h-4 sm:w-4",
                      isActive
                        ? "scale-100 bg-orange-400 opacity-100 shadow-sm shadow-orange-500/50"
                        : "scale-75 bg-white/40 opacity-60 hover:bg-white/60",
                    )}
                    disabled={isActive}
                    key={`select-button-${index}`}
                    onClick={setTestimonial(index)}
                    role="tab"
                    type="button"
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
});

Testimonials.displayName = "Testimonials";

const TestimonialCard: FC<{
  testimonial: TestimonialEntry;
  isActive: boolean;
}> = memo(({ testimonial: { text, name, image }, isActive }) => (
  <div
    className={classNames(
      "flex w-full shrink-0 snap-start snap-always flex-col items-start gap-y-4 p-2 transition-opacity duration-1000 sm:flex-row sm:gap-x-6",
      isActive ? "opacity-100" : "opacity-0",
    )}
  >
    {image ? (
      <div className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
        <QuoteIcon className="absolute -left-2 -top-2 h-4 w-4 stroke-black text-white" />
        <Image
          alt={`${name} avatar`}
          className="rounded-full object-cover"
          fill
          sizes="(max-width: 640px) 56px, 64px"
          src={image}
        />
      </div>
    ) : (
      <QuoteIcon className="h-5 w-5 shrink-0 text-white sm:h-8 sm:w-8" />
    )}
    <div className="flex flex-col gap-y-4">
      <p className="prose prose-sm font-medium italic text-white sm:prose-base">
        {text}
      </p>
      <p className="text-xs italic text-white sm:text-sm md:text-base lg:text-lg">
        -- {name}
      </p>
    </div>
  </div>
));

TestimonialCard.displayName = "TestimonialCard";

export default Testimonials;
