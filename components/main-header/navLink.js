"use client";

import Link from "next/link";
import classes from "./navLink.module.css";
import { usePathname } from "next/navigation";
function NavLink({ href, children }) {
  const getPathName = usePathname();

  return (
    <Link
      href={href}
      className={`${
        getPathName.startsWith(href) ? `${classes.navLink} ${classes.active}` : `${classes.navLink}`
      }`}
    >
      {children}
    </Link>
  );
}

export default NavLink;
