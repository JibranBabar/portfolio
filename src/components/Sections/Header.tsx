import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Bars3BottomRightIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import Link from "next/link";
import { FC, memo, useCallback, useMemo, useState } from "react";

import { HEADER_NAV_ELEMENT_ID } from "../../config";
import { SectionId } from "../../data/data";
import { useNavObserver } from "../../hooks/useNavObserver";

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
      <MobileNav currentSection={currentSection} navSections={navSections} />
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

const MobileNav: FC<{
  navSections: SectionId[];
  currentSection: SectionId | null;
}> = memo(({ navSections, currentSection }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleOpen = useCallback(() => {
    setIsOpen((previous) => !previous);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const baseClass =
    "p-2 rounded-md first-letter:uppercase transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500";
  const activeClass = classNames(
    baseClass,
    "bg-neutral-900 text-white font-bold",
  );
  const inactiveClass = classNames(baseClass, "text-neutral-200 font-medium");
  return (
    <>
      <button
        aria-label="Menu Button"
        className="fixed right-2 top-2 z-40 rounded-md bg-orange-500 p-2 ring-offset-gray-800/60 hover:bg-orange-400 focus:outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:hidden"
        onClick={toggleOpen}
      >
        <Bars3BottomRightIcon className="h-8 w-8 text-white" />
        <span className="sr-only">Open sidebar</span>
      </button>
      <Dialog
        open={isOpen}
        onClose={close}
        className="fixed inset-0 z-40 flex sm:hidden"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-stone-900/75 duration-300 ease-linear data-closed:opacity-0"
        />
        <DialogPanel
          transition
          className="relative h-full w-4/5 bg-stone-800 duration-300 ease-in-out data-closed:-translate-x-full"
        >
          <nav className="mt-5 flex flex-col gap-y-2 px-2">
            {navSections.map((section) => (
              <NavItem
                activeClass={activeClass}
                current={section === currentSection}
                inactiveClass={inactiveClass}
                key={section}
                onClick={close}
                section={section}
              />
            ))}
          </nav>
        </DialogPanel>
      </Dialog>
    </>
  );
});

MobileNav.displayName = "MobileNav";

const NavItem: FC<{
  section: string;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
  onClick?: () => void;
}> = memo(({ section, current, inactiveClass, activeClass, onClick }) => {
  return (
    <Link
      className={classNames(current ? activeClass : inactiveClass)}
      href={`/#${section}`}
      onClick={onClick}
    >
      {section}
    </Link>
  );
});

NavItem.displayName = "NavItem";

Header.displayName = "Header";
export default Header;
