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
    const heroRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // === 1. PARALLAX MULTI-CAPA (blobs se mueven a distintas velocidades) ===
            blobRefs.current.forEach((blob, i) => {
                if (!blob) return;
                gsap.to(blob, {
                    y: i === 0 ? -120 : -90,
                    x: i === 0 ? 60 : -50,
                    scale: i === 0 ? 1.2 : 1.4,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: 2,
                    }
                });
            });

            // === 2. KINETIC TYPOGRAPHY: cada palabra del título se revela con stagger ===
            if (titleRef.current) {
                const words = titleRef.current.querySelectorAll("span");
                gsap.fromTo(words,
                    { 
                        y: 60, 
                        opacity: 0, 
                        rotateX: -30, 
                        transformPerspective: 600,
                        filter: "blur(4px)"
                    },
                    {
                        y: 0,
                        opacity: 1,
                        rotateX: 0,
                        filter: "blur(0px)",
                        duration: 0.8,
                        stagger: 0.08,
                        ease: "power3.out",
                        delay: 0.3,
                    }
                );
            }

            // === 3. SCROLL-TRIGGERED GLOW: el brillo del badge cambia con scroll ===
            const badge = document.querySelector(`.${styles.badge}`);
            if (badge) {
                gsap.to(badge, {
                    boxShadow: "0 0 40px rgba(0, 242, 255, 0.3), 0 0 80px rgba(0, 112, 243, 0.1)",
                    borderColor: "rgba(0, 242, 255, 0.5)",
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: "top 60%",
                        end: "bottom top",
                        scrub: 1,
                    }
                });
            }

        }, heroRef);

        return () => ctx.revert();
    }, []);

    // Split title text into individual words for kinetic typography
    const titleText = t.title?.props?.children || "Soluciones Tecnológicas a tu Medida";
    const titleParts = typeof titleText === 'string' 
        ? titleText.split(' ').filter(Boolean)
        : ["Soluciones", "Tecnológicas", "a", "tu", "Medida"];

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
                        <Sparkles size={16} style={{ display: 'inline', opacity: 0.6 }} />
                        Adriel's Systems
                    </motion.div>

                    {/* Kinetic Typography: each word is a span that GSAP animates */}
                    <h1 className={styles.title} ref={titleRef}>
                        {titleParts.map((word: string, i: number) => (
                            <span key={i} className={styles.titleWord} style={{ marginRight: '0.3em' }}>
                                {word}
                            </span>
                        ))}
                    </h1>

                    <motion.span
                        className={styles.badge}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        {t.badge}
                    </motion.span>

                    <motion.div
                        className={styles.ctaWrapper}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.0, duration: 0.6 }}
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
