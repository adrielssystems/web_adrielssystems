"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Navbar.module.css";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, User } from "lucide-react";
import Image from "next/image";

import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { language, toggleLanguage } = useLanguage();
    const t = translations[language].navbar;
    const navRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll, { passive: true });
        const handleResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    useEffect(() => {
        if (navRef.current) {
            gsap.fromTo(navRef.current,
                { y: -30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
            );
        }
    }, []);

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [menuOpen]);

    return (
        <nav ref={navRef} className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="#inicio" className={styles.logo} onClick={() => setMenuOpen(false)}>
                    <Image
                        src="/logofinal2.webp"
                        alt="Adriel's Systems"
                        width={267}
                        height={67}
                        className={styles.logoImage}
                        priority
                    />
                </Link>

                <div className={styles.navActions}>
                    <button 
                        onClick={toggleLanguage} 
                        className={styles.actionIconButton} 
                        title={language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
                        aria-label="Toggle Language"
                    >
                        <Globe size={22} />
                        <span className={styles.langText}>{language.toUpperCase()}</span>
                    </button>

                    <a 
                        href="https://app.adrielssystems.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={styles.actionIconButton}
                        title={t.cta}
                        aria-label="Client Portal"
                    >
                        <User size={22} />
                    </a>

                    {!menuOpen && (
                        <button
                            className={styles.menuToggle}
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open Menu"
                        >
                            <Menu size={26} />
                        </button>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            className={styles.backdrop}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                        />
                        <motion.div
                            className={styles.drawer}
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
                        >
                            <div className={styles.drawerHeader}>
                                <span className={styles.drawerTitle}>Menu</span>
                                <button 
                                    onClick={() => setMenuOpen(false)} 
                                    className={styles.closeButton}
                                    aria-label="Close Menu"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            <div className={styles.drawerLinks}>
                                {t.items.map((link, idx) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            className={styles.drawerLink}
                                            onClick={() => setMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                            <div className={styles.drawerFooter}>
                                <a 
                                    href="https://app.adrielssystems.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className={styles.drawerCta}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <User size={18} />
                                    <span>{t.cta}</span>
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
}
