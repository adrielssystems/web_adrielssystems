"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import styles from "./HeroSection.module.css";

import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

// Variantes de framer-motion (más ligeras que GSAP ScrollTrigger con scrub)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 }
  }
};

const wordVariants = {
  hidden: { y: 40, opacity: 0, rotateX: -20 },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: { duration: 0.6, ease: "easeOut" as const }
  }
};

const fadeUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

export default function HeroSection() {
    const { language } = useLanguage();
    const t = translations[language].hero;

    const titleText = "Soluciones Tecnológicas A Tu Medida";
    const titleParts = titleText.split(" ");

    return (
        <section id="inicio" className={styles.hero}>
            <div className={styles.dynamicBg} aria-hidden="true">
                <div className={styles.blob}></div>
                <div className={styles.blob}></div>
            </div>
            <div className={styles.overlay} aria-hidden="true"></div>
            <div className={styles.gridOverlay} aria-hidden="true"></div>

            <div className={`container ${styles.content}`}>
                <motion.div
                    className={styles.contentInner}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={fadeUp} className={styles.brandTitle}>
                        <Sparkles size={16} style={{ display: 'inline', opacity: 0.6 }} />
                        Adriel's Systems
                    </motion.div>

                    {/* Kinetic Typography: cada palabra con stagger nativo de framer-motion */}
                    <h1 className={styles.title}>
                        {titleParts.map((word, i) => (
                            <motion.span
                                key={i}
                                variants={wordVariants}
                                style={{ display: 'inline-block', marginRight: '0.25em' }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.span variants={fadeUp} className={styles.badge}>
                        {t.badge}
                    </motion.span>

                    <motion.div variants={fadeUp} className={styles.ctaWrapper}>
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
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                aria-hidden="true"
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    );
}
