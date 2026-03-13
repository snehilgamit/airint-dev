"use client";
import styles from "./MenuBar.module.css";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";
import { useSendTo } from "@/helpers/useSend";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/tools/resume", label: "Tools" },
];

export const MenuBar = () => {
  const sendTo = useSendTo();
  const pathname = usePathname();

  return (
    <div className={`${styles.menubar} flex justify-between items-center gap-5 text-center`}>
      <ul className={`${styles.menu_items} flex justify-between items-center gap-6 font-medium`}>
        {navLinks.map(({ href, label }) => (
          <li key={href} className="cursor-pointer">
            <Link
              href={href}
              className={`text-sm transition-colors hover:text-tertiary ${pathname === href ? "text-tertiary font-semibold" : "text-on-background/70"}`}
            >
              {label}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/dashboard">
            <span className="text-sm text-on-background/70 hover:text-tertiary transition-colors cursor-pointer">Dashboard</span>
          </Link>
        </li>
        <li>
          <Link href="/sign-up">
            <button className="px-6 py-2 rounded-full bg-tertiary text-white text-sm font-semibold hover:bg-tertiary/90 transition-all duration-200 shadow-sm">
              Try Free
            </button>
          </Link>
        </li>
        <li>
          <ThemeSwitcher />
        </li>
      </ul>
    </div>
  );
};
