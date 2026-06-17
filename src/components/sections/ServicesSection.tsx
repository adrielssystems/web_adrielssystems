"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Globe, Server, Cpu, ShieldCheck, Layout, Bot, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ServicesSection.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const iconMap: Record<string, React.ReactNode> = {
    web: <Layout size={32} />,
    hosting: <Server size={32} />,
    vps: <Cpu size={32} />,
    automation: <Bot size={32} />,
};

export default function ServicesSection() {
    const { language } = useLanguage();
    const t = translations[language].services;
    const [activeTab, setActiveTab] = useState("web");
    const sectionRef = useRef(null);
    const cardsRef = useRef<(HTMLButtonElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        
        const cards = cardsRef.current.filter(Boolean);
        if (cards.length > 0) {
            gsap.fromTo(cards,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.5,
                    stagger: 0.08,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        end: "top 45%",
                        toggleActions: "play none none reverse",
                    }
                }
            );
        }
    }, []);

    const services = [
        { id: "web", ...t.items.web, icon: iconMap.web },
        { id: "hosting", ...t.items.hosting, icon: iconMap.hosting },
        { id: "vps", ...t.items.vps, icon: iconMap.vps },
        { id: "automation", ...t.items.automation, icon: iconMap.automation },
    ];

    const activeService = services.find((s) => s.id === activeTab);

    return (
        <section id="servicios" className={styles.services} ref={sectionRef}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        {t.title}
                    </h2>
                    <p className={styles.subtitle}>{t.subtitle}</p>
                </div>

                <div className={styles.contentGrid}>
                    <div className={styles.tabsMenu}>
                        {services.map((s, i) => (
                            <motion.button
                                key={s.id}
                                ref={(el) => { cardsRef.current[i] = el; }}
                                className={`${styles.tabItem} ${activeTab === s.id ? styles.active : ""}`}
                                onClick={() => setActiveTab(s.id)}
                                whileHover={{ scale: 1.02, x: 4 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className={styles.iconWrapper}>{s.icon}</span>
                                <span className={styles.tabTitle}>{s.title}</span>
                            </motion.button>
                        ))}
                    </div>

                    <div className={styles.displayArea}>
                        <AnimatePresence mode="wait">
                            {activeService && (
                                <motion.div
                                    key={activeService.id}
                                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className={styles.serviceCard}
                                >
                                    <h3 className={styles.cardTitle}>{activeService.title}</h3>
                                    <p className={styles.cardDesc}>{activeService.desc}</p>
                                    <div className={styles.featuresList}>
                                        {(activeService.features || []).map((f: string, i: number) => (
                                            <motion.div
                                                key={i}
                                                className={styles.featureItem}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.08 }}
                                            >
                                                <ShieldCheck size={20} className={styles.checkIcon} />
                                                <span>{f}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
