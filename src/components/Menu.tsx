"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import CTAButton from "./Buttons/CTAButton";
import ItemsMenu from "./ItemsMenu";
import Logo from "./Logo";

import { AnimatePresence, motion } from "framer-motion";

export default function Menu() {
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [openMenu, setOpenMenu] = useState(false);
  const plusIcon = "assets/plus.svg";
  const lessIcon = "assets/minus.svg";

  useEffect(() => {
    const triggerForm = document.getElementById("form");

    if (!triggerForm) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMenuVisible(!entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.6,
      },
    );

    observer.observe(triggerForm);

    return () => {
      observer.disconnect(); // Remove o observador ao desmontar
    };
  }, []);

  return (
    <nav
      className={`relative flex justify-center items-center duration-500 transition-opacity ${isMenuVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="w-full sm:w-fit fixed z-60 bottom-6 gap-4 md:gap-12 xl:gap-20 flex flex-col justify-between rounded-lg md:rounded-2xl px-6 py-3 bg-liquid mx-4">
        <div className="absolute mx-4 inset-0 bg-opacity-20 backdrop-blur-md rounded-lg md:rounded-2xl border-b border-t border-[rgba(255,255,255,0.24)]" />
        <AnimatePresence>
          {openMenu && (
            <motion.div
              className="overflow-hidden rounded-lg md:rounded-2xl md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ ease: "easeInOut", duration: 0.2 }}
            >
              <motion.div
                animate={{ y: 0, opacity: 1 }}
                initial={{ y: 72, opacity: 0 }}
                transition={{ ease: "easeInOut", duration: 0.2 }}
                exit={{ y: 72, opacity: 0 }}
                className="flex flex-col justify-center gap-6"
              >
                <div className="sm:hidden">
                  <CTAButton href="/">Fale com um especialista</CTAButton>
                </div>
                <ItemsMenu />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative px-4 gap-6 md:gap-8 xl:gap-20 flex items-center justify-between">
          <Link href="#hero" className="flex items-center justify-center">
            <Logo isTitle isOpenMenu={openMenu} />
          </Link>
          <div className="hidden sm:block md:hidden">
            <CTAButton href="#form">Fale com um especialista</CTAButton>
          </div>
          <div className="hidden md:flex items-center">
            <ItemsMenu>
              <li>
                <CTAButton href="#form">Fale com um especialista</CTAButton>
              </li>
            </ItemsMenu>
          </div>
          <motion.button
            onClick={() => setOpenMenu(!openMenu)}
            className="md:hidden bg-darkest p-1 rounded-full h-8 w-8 outline-none"
            whileTap={{ scale: 1.4 }}
          >
            <Image
              src={openMenu ? lessIcon : plusIcon}
              alt="Ícone de expansão do menu"
              width={32}
              height={32}
            />
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
