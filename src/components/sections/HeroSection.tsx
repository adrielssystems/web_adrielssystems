"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HeroSection.module.css";

import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function HeroSection() {
    const { language } = useLanguage();
    const t = translations[language].hero;
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // Parallax para blobs del hero
            blobRefs.current.forEach((blob, i) => {
                if (!blob) return;
                gsap.to(blob, {
                    y: i === 0 ? -80 : -60,
                    x: i === 0 ? 40 : -30,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: 1.5,
                    }
                });
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="inicio" className={styles.hero} ref={heroRef}>
            <div className={styles.dynamicBg}>
                <div className={styles.blob} ref={(el) => { blobRefs.current[0] = el; }}></div>
                <div className={styles.blob} ref={(el) => { blobRefs.current[1] = el; }}></div>
            </div>
            <div className={styles.overlay}></div>
            <div className={styles.gridOverlay}></div>

            <div className={`container ${styles.content}`}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className={styles.contentInner}
                >
                    <motion.div
                        className={styles.brandTitle}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <Sparkles size={16} style={{ display: 'inline', marginRight: 8, opacity: 0.6 }} />
                        Adriel's Systems
                    </motion.div>

                    <h1 className={styles.title} ref={titleRef}>
                        {t.title}
                    </h1>

                    <motion.span
                        className={styles.badge}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {t.badge}
                    </motion.span>

                    <motion.div
                        className={styles.ctaWrapper}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <Link href="#planes">
                            <button className={styles.primaryBtn}>{t.ctaPrimary}</button>
                        </Link>
                        <button
                            className={styles.secondaryBtn}
                            onClick={() => {
                                const message = language === 'es'
                                    ? "Hola, me gustaría saber más sobre sus servicios."
                                    : "Hello, I would like to know more about your services.";
                                window.dispatchEvent(new CustomEvent('chatbot:send', { detail: { message } }));
                            }}
                        >
                            {t.ctaSecondary}
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className={styles.scrollIndicator}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    );
}
