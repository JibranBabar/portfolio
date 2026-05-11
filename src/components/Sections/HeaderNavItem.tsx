import classNames from "classnames";
import Link from "next/link";
import { FC, memo } from "react";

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

export default NavItem;
