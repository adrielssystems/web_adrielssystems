"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Headset } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./PricingSection.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function PricingSection() {
    const { language } = useLanguage();
    const t = translations[language].pricing;
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const supportRef = useRef<HTMLDivElement>(null);
    const priceRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // === 1. STAGGER DRAMÁTICO con slide 3D ===
            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                gsap.fromTo(card,
                    {
                        y: 80,
                        opacity: 0,
                        rotationX: 15,
                        transformPerspective: 1000,
                    },
                    {
                        y: 0,
                        opacity: 1,
                        rotationX: 0,
                        duration: 0.9,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 75%",
                            end: "top 35%",
                            scrub: 1.5,
                        }
                    }
                );
            });

            // === 2. MICRO-DELIGHT: los precios se "revelan" con scale ===
            priceRefs.current.forEach((price, i) => {
                if (!price) return;
                gsap.fromTo(price,
                    { scale: 0.5, opacity: 0 },
                    {
                        scale: 1, opacity: 1,
                        duration: 0.6,
                        delay: i * 0.15 + 0.4,
                        scrollTrigger: {
                            trigger: price,
                            start: "top 85%",
                            end: "top 70%",
                            scrub: 1,
                        }
                    }
                );
            });

            // === 3. CINEMATIC REVEAL para soporte ===
            if (supportRef.current) {
                gsap.fromTo(supportRef.current,
                    { y: 60, opacity: 0, scale: 0.95 },
                    {
                        y: 0, opacity: 1, scale: 1,
                        duration: 1,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: supportRef.current,
                            start: "top 85%",
                            end: "top 55%",
                            scrub: 1.5,
                        }
                    }
                );
            }

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="planes" className={styles.pricing} ref={sectionRef}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>{t.title}</h2>
                    <p className={styles.subtitle}>{t.subtitle}</p>
                </div>

                <div className={styles.grid}>
                    {t.plans.map((plan: { name: string; price: string; description: string; features: string[] }, index: number) => (
                        <div
                            key={plan.name}
                            ref={(el) => { cardsRef.current[index] = el; }}
                            className={`${styles.card} ${index === 1 ? styles.popular : ""}`}
                        >
                            {index === 1 && <span className={styles.popularBadge}>{t.popularBadge}</span>}
                            <h3 className={styles.planName}>{plan.name}</h3>
                            <div className={styles.priceWrapper}>
                                <span className={styles.currency}>$</span>
                                <span className={styles.price} ref={(el) => { priceRefs.current[index] = el; }}>{plan.price}</span>
                                <span className={styles.period}>{t.period}</span>
                            </div>
                            <p className={styles.planDescription}>{plan.description}</p>
                            <ul className={styles.features}>
                                {plan.features.map((feature: string, i: number) => (
                                    <li key={i} className={styles.featItem}>
                                        <Check size={18} className={styles.check} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => {
                                    const message = `${t.ctaMessage} ${plan.name}`;
                                    window.dispatchEvent(new CustomEvent('chatbot:send', { detail: { message } }));
                                }}
                                className={styles.selectBtn}
                            >
                                {t.cta}
                            </button>
                        </div>
                    ))}
                </div>

                <div ref={supportRef} className={styles.supportSection}>
                    <div className={styles.supportCard}>
                        <div className={styles.supportContent}>
                            <div className={styles.supportInfo}>
                                <div className={styles.supportIcon}>
                                    <Headset size={40} />
                                </div>
                                <div>
                                    <h3 className={styles.supportTitle}>{t.support.title}</h3>
                                    <p className={styles.supportText}>{t.support.text}</p>
                                </div>
                            </div>
                            <div className={styles.supportPricing}>
                                <span className={styles.supportLabel}>{t.support.label}</span>
                                <span className={styles.supportRange}>{t.support.range}</span>
                                <span className={styles.supportNote}>{t.support.note}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
