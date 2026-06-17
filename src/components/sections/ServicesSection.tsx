"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout, Server, Cpu, Bot, ShieldCheck, Sparkles } from "lucide-react";
import styles from "./ServicesSection.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const iconMap: Record<string, React.ReactNode> = {
    web: <Layout size={28} />,
    hosting: <Server size={28} />,
    vps: <Cpu size={28} />,
    automation: <Bot size={28} />,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function ServicesSection() {
    const { language } = useLanguage();
    const t = translations[language].services;
    const [activeTab, setActiveTab] = useState("web");

    const services = [
        { id: "web", ...t.items.web, icon: iconMap.web },
        { id: "hosting", ...t.items.hosting, icon: iconMap.hosting },
        { id: "vps", ...t.items.vps, icon: iconMap.vps },
        { id: "automation", ...t.items.automation, icon: iconMap.automation },
    ];

    const activeService = services.find((s) => s.id === activeTab);

    return (
        <section id="servicios" className={styles.services}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                >
                    <h2 className={styles.title}>{t.title}</h2>
                    <p className={styles.subtitle}>{t.subtitle}</p>
                </motion.div>

                <div className={styles.contentGrid}>
                    <motion.div
                        className={styles.tabsMenu}
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {services.map((s) => (
                            <motion.button
                                key={s.id}
                                variants={itemVariants}
                                className={`${styles.tabItem} ${activeTab === s.id ? styles.active : ""}`}
                                onClick={() => setActiveTab(s.id)}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className={styles.iconWrapper}>{s.icon}</span>
                                <span className={styles.tabTitle}>{s.title}</span>
                            </motion.button>
                        ))}
                    </motion.div>

                    <div className={styles.displayArea}>
                        <AnimatePresence mode="wait">
                            {activeService && (
                                <motion.div
                                    key={activeService.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className={styles.serviceCard}
                                >
                                    <h3 className={styles.cardTitle}>{activeService.title}</h3>
                                    <p className={styles.cardDesc}>{activeService.desc}</p>
                                    <div className={styles.featuresList}>
                                        {(activeService.features || []).map((f: string, i: number) => (
                                            <motion.div
                                                key={i}
                                                className={styles.featureItem}
                                                initial={{ opacity: 0, x: -8 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.05 }}
                                            >
                                                <ShieldCheck size={18} className={styles.checkIcon} />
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
