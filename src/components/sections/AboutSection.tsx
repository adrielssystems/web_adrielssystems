"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Shield, Rocket, Star } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./AboutSection.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const icons = [Shield, Rocket, Star];

export default function AboutSection() {
    const { language } = useLanguage();
    const t = translations[language].about;
    const sectionRef = useRef<HTMLElement>(null);
    const floatingRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const valuesRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // === 1. CINEMATIC SCROLLYTELLING: cada valor se revela como escena ===
            valuesRef.current.forEach((el, i) => {
                if (!el) return;
                gsap.fromTo(el,
                    { 
                        opacity: 0, 
                        x: -60, 
                        scale: 0.9,
                        filter: "blur(2px)"
                    },
                    {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        filter: "blur(0px)",
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            end: "top 55%",
                            scrub: 1.5,
                        }
                    }
                );
            });

            // === 2. PARALLAX MULTI-CAPA: floating card se mueve con scroll ===
            if (floatingRef.current) {
                gsap.to(floatingRef.current, {
                    y: -60,
                    x: 20,
                    rotation: -3,
                    scale: 1.1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 2,
                    }
                });
            }

            // === 3. MICRO-DELIGHT: el video cambia de brillo con scroll ===
            if (videoRef.current) {
                gsap.to(videoRef.current, {
                    filter: "grayscale(0) brightness(1.1)",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        end: "top 30%",
                        scrub: 1,
                    }
                });
            }

            // === 4. STOP MOTION en la tarjeta flotante (se ilumina al entrar) ===
            if (floatingRef.current) {
                gsap.fromTo(floatingRef.current,
                    { 
                        boxShadow: "0 0 0px rgba(0, 112, 243, 0)",
                        scale: 0.85,
                    },
                    {
                        boxShadow: "0 20px 60px rgba(0, 112, 243, 0.5), 0 0 100px rgba(0, 242, 255, 0.2)",
                        scale: 1,
                        duration: 0.8,
                        scrollTrigger: {
                            trigger: floatingRef.current,
                            start: "top 85%",
                            end: "top 60%",
                            scrub: 1,
                        }
                    }
                );
            }

        }, sectionRef);

        return () => ctx.revert();
    }, []);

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
                        <h2 className={styles.title}>{t.title}</h2>
                        <p className={styles.description}>{t.description}</p>

                        <div className={styles.valuesGrid}>
                            {t.values.map((value: { title: string; description: string }, index: number) => {
                                const Icon = icons[index];
                                return (
                                    <div
                                        key={index}
                                        className={styles.valueItem}
                                        ref={(el) => { valuesRef.current[index] = el; }}
                                    >
                                        <div className={styles.valueIcon}>
                                            <Icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className={styles.valueTitle}>{value.title}</h4>
                                            <p className={styles.valueText}>{value.description}</p>
                                        </div>
                                    </div>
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
                                ref={videoRef}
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
