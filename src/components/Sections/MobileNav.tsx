import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Bars3BottomRightIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { FC, memo, useCallback, useState } from "react";

import { SectionId } from "../../data/data";
import NavItem from "./HeaderNavItem";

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
        type="button"
      >
        <Bars3BottomRightIcon className="h-8 w-8 text-white" />
        <span className="sr-only">Open sidebar</span>
      </button>
      <Dialog
        className="fixed inset-0 z-40 flex sm:hidden"
        onClose={close}
        open={isOpen}
      >
        <DialogBackdrop
          className="fixed inset-0 bg-stone-900/75 duration-300 ease-linear data-closed:opacity-0"
          transition
        />
        <DialogPanel
          className="relative h-full w-4/5 bg-stone-800 duration-300 ease-in-out data-closed:-translate-x-full"
          transition
        >
          <nav className="mt-5 flex flex-col gap-y-2 px-2">
            <p className="mb-2 px-2 font-display text-sm font-bold tracking-tight text-white">
              Jibran Babar
            </p>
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

export default MobileNav;
