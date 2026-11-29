
"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import {
  Menu,
  X,
  ArrowDownToLine,
  Sun,
  Moon,
} from "lucide-react";

const navItems = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang Saya", href: "#about" },
  { label: "Portofolio", href: "#projects" },
  { label: "Pendidikan", href: "#education" },
  { label: "Sertifikasi", href: "#certifications" },
  { label: "Kontak", href: "#contact" },
];

const CV_PATH = "/cv/CV_Ungga Putra Mahendra.pdf";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isLight, setIsLight] = useState(false);

  // Inisialisasi tema dari localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const lightMode = savedTheme === "light";

    setIsLight(lightMode);

    document.documentElement.dataset.theme = lightMode
      ? "light"
      : "dark";
  }, []);

  // Mengubah tema
  const toggleTheme = () => {
    const nextTheme = isLight ? "dark" : "light";

    setIsLight(nextTheme === "light");

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
  };

  // Mengatur navbar dan section aktif saat scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition =
        window.scrollY + window.innerHeight * 0.35;

      const pageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (pageBottom) {
        setActiveSection("contact");
        return;
      }

      for (const item of [...navItems].reverse()) {
        const section = document.querySelector(item.href);

        if (
          section &&
          section.getBoundingClientRect().top +
          window.scrollY <=
          scrollPosition
        ) {
          setActiveSection(item.href.replace("#", ""));
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Navigasi section dan menutup menu mobile
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();

    const target = document.querySelector(href);

    if (!target) {
      console.warn(`Section ${href} tidak ditemukan`);
      return;
    }

    setMenuOpen(false);

    window.setTimeout(
      () => {
        const navbarHeight = 80;

        const targetPosition =
          target.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        window.history.replaceState(null, "", href);
      },
      menuOpen ? 350 : 0
    );
  };

  // Tombol tema
  const ThemeButton = () => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isLight
          ? "Aktifkan dark mode"
          : "Aktifkan light mode"
      }
      title={
        isLight
          ? "Aktifkan dark mode"
          : "Aktifkan light mode"
      }
      className={`group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${isLight
        ? "border-black/15 text-zinc-800 hover:bg-black/5"
        : "border-white/15 text-white hover:bg-white/5"
        }`}
    >
      {isLight ? (
        <Moon
          size={18}
          className="text-violet-400 transition-transform duration-500 ease-in-out group-hover:rotate-45"
        />
      ) : (
        <Sun
          size={18}
          className="text-yellow-400 transition-transform duration-500 ease-in-out group-hover:rotate-45"
        />
      )}
    </button>
  );

  // Tombol CV
  const DownloadCV = () => (
    <a
      href={CV_PATH}
      download
      className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-orange-600"
    >
      <ArrowDownToLine size={16} />
      Unduh CV
    </a>
  );

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${scrolled
        ? isLight
          ? "border-b border-black/10 bg-white/90 shadow-sm backdrop-blur-xl"
          : "border-b border-white/10 bg-[#151515]/90 shadow-sm backdrop-blur-xl"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
        {/* Logo */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, "#home")}
          className={`shrink-0 text-xl font-bold tracking-tight transition-colors duration-300 ${isLight ? "text-zinc-900" : "text-white"
            }`}
        >
          UPTRANDRA<span className="text-orange-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive =
              activeSection === item.href.replace("#", "");

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) =>
                  handleNavClick(event, item.href)
                }
                className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 ${isActive
                  ? "text-orange-500"
                  : isLight
                    ? "text-zinc-600 hover:text-orange-500"
                    : "text-zinc-400 hover:text-orange-500"
                  }`}
              >
                {item.label}

                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute inset-0 -z-10 rounded-full border border-orange-500/50"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeButton />
          <DownloadCV />
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeButton />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Tutup menu" : "Buka menu"
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${isLight
              ? "border-black/15 text-zinc-800 hover:bg-black/5"
              : "border-white/15 text-white hover:bg-white/5"
              }`}
          >
            {menuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <motion.div
        initial={false}
        animate={{
          height: menuOpen ? "auto" : 0,
          opacity: menuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden md:hidden"
      >
        <div
          className={`border-t px-5 pb-6 pt-4 ${isLight
            ? "border-black/10 bg-white"
            : "border-white/10 bg-[#151515]"
            }`}
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                activeSection ===
                item.href.replace("#", "");

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) =>
                    handleNavClick(event, item.href)
                  }
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-300 ${isActive
                    ? "bg-orange-500/10 text-orange-500"
                    : isLight
                      ? "text-zinc-600 hover:bg-black/5 hover:text-orange-500"
                      : "text-zinc-400 hover:bg-white/5 hover:text-orange-500"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile CV Button */}
          <a
            href={CV_PATH}
            download
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-orange-600"
          >
            <ArrowDownToLine size={16} />
            Unduh CV
          </a>
        </div>
      </motion.div>
    </motion.header>
  );
}
