"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Shield, Rocket, Star } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./AboutSection.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const iconMap = {
    shield: Shield,
    rocket: Rocket,
    star: Star,
};

export default function AboutSection() {
    const { language } = useLanguage();
    const t = translations[language].about;
    const sectionRef = useRef(null);
    const floatingRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // Parallax suave en la tarjeta flotante
            if (floatingRef.current) {
                gsap.to(floatingRef.current, {
                    y: -30,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.5,
                    }
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const icons = [Shield, Rocket, Star];

    return (
        <section id="nosotros" className={styles.about} ref={sectionRef}>
            <div className="container">
                <div className={styles.grid}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className={styles.sectionBadge}>{t.badge}</span>
                        <h2 className={styles.title}>
                            {t.title}
                        </h2>
                        <p className={styles.description}>
                            {t.description}
                        </p>

                        <div className={styles.valuesGrid}>
                            {t.values.map((value, index) => {
                                const Icon = icons[index];
                                return (
                                    <motion.div
                                        key={index}
                                        className={styles.valueItem}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                    >
                                        <div className={styles.valueIcon}>
                                            <Icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className={styles.valueTitle}>
                                                {value.title}
                                            </h4>
                                            <p className={styles.valueText}>
                                                {value.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.imageContent}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={styles.imageWrapper}>
                            <div className={styles.imageOverlay}></div>
                            <video
                                src="/server.mp4"
                                className={styles.mainImage}
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                        </div>
                        <div className={styles.floatingCard} ref={floatingRef}>
                            <span className={styles.cardNumber}>{t.years}</span>
                            <span className={styles.cardLabel}>{t.yearsLabel}</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
