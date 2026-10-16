import classNames from "classnames";
import dynamic from "next/dynamic";
import Link from "next/link";
import { FC, memo, useCallback, useMemo, useState } from "react";

import { HEADER_NAV_ELEMENT_ID } from "../../config";
import { SectionId } from "../../data/data";
import { useNavObserver } from "../../hooks/useNavObserver";
import NavItem from "./HeaderNavItem";

const MobileNavClient = dynamic(() => import("./MobileNav"), {
  ssr: false,
});

const Header: FC = memo(() => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);
  const navSections = useMemo(
    () => [
      SectionId.About,
      SectionId.Portfolio,
      SectionId.Resume,
      SectionId.Testimonials,
      SectionId.Contact,
    ],
    [],
  );

  const intersectionHandler = useCallback((section: SectionId | null) => {
    section && setCurrentSection(section);
  }, []);

  useNavObserver(
    navSections.map((section) => `#${section}`).join(","),
    intersectionHandler,
  );

  return (
    <>
      <MobileNavClient
        currentSection={currentSection}
        navSections={navSections}
      />
      <DesktopNav currentSection={currentSection} navSections={navSections} />
    </>
  );
});

const DesktopNav: FC<{
  navSections: SectionId[];
  currentSection: SectionId | null;
}> = memo(({ navSections, currentSection }) => {
  const baseClass =
    "-m-1.5 rounded-md p-1.5 text-sm font-semibold uppercase tracking-wide first-letter:uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 text-neutral-300 sm:hover:text-orange-400";
  const activeClass = classNames(baseClass, "text-orange-500");
  const inactiveClass = classNames(baseClass, "text-neutral-100");
  return (
    <header
      className="fixed top-0 z-50 hidden w-full border-b border-white/5 bg-neutral-950/55 p-4 shadow-sm shadow-black/20 backdrop-blur-md sm:block"
      id={HEADER_NAV_ELEMENT_ID}
    >
      <nav className="mx-auto flex max-w-screen-xl items-center justify-between gap-x-6 px-2 lg:px-4">
        <Link
          className="shrink-0 font-display text-sm font-bold tracking-tight text-white transition hover:text-orange-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:text-base"
          href={`/#${SectionId.Hero}`}
        >
          Jibran Babar
        </Link>
        <div className="flex flex-wrap justify-end gap-x-6 gap-y-1">
          {navSections.map((section) => (
            <NavItem
              activeClass={activeClass}
              current={section === currentSection}
              inactiveClass={inactiveClass}
              key={section}
              section={section}
            />
          ))}
        </div>
      </nav>
    </header>
  );
});

DesktopNav.displayName = "DesktopNav";

Header.displayName = "Header";
export default Header;
