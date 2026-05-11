import classNames from "classnames";
import dynamic from "next/dynamic";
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
      SectionId.Resume,
      SectionId.Portfolio,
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
      <nav className="flex justify-center gap-x-8">
        {navSections.map((section) => (
          <NavItem
            activeClass={activeClass}
            current={section === currentSection}
            inactiveClass={inactiveClass}
            key={section}
            section={section}
          />
        ))}
      </nav>
    </header>
  );
});

DesktopNav.displayName = "DesktopNav";

Header.displayName = "Header";
export default Header;
