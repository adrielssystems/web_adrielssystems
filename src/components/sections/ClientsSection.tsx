"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import styles from "./ClientsSection.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

const clients = [
    { name: "Ocean Construction", logo: "/logos/LogoOcean.webp", url: "https://oceanconstruction.us" },
    { name: "Autana Group RD", logo: "/logos/LogoAutanagrouprd.webp", url: "https://autanagrouprd.com" },
    { name: "Gente Pro 80", logo: "/logos/Logogentepro80.webp", url: "https://gentepro80.com" },
    { name: "Sushi Higuerote", logo: "/logos/LogoSushihiguerote.webp", url: "https://sushihiguerote.com" },
    { name: "Calmiranda", logo: "/logos/LogoCalmiranda.webp", url: "https://calmiranda.com" },
    { name: "Motor X", logo: "/logos/LogoMotorx.webp", url: "https://motorxcars.com" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ 
    opacity: 1, y: 0, 
    transition: { delay: i * 0.06, duration: 0.35 } 
  })
};

export default function ClientsSection() {
    const { language } = useLanguage();
    const t = translations[language].clients;

    return (
        <section id="clientes" className={styles.clients}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                >
                    <span className={styles.badge}>{t.badge}</span>
                    <h2 className={styles.title}>{t.title}</h2>
                    <p className={styles.subtitle}>{t.subtitle}</p>
                </motion.div>

                <div className={styles.grid}>
                    {clients.map((client, index) => (
                        <motion.div
                            key={index}
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={cardVariants}
                            className={styles.card}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                        >
                            <div className={styles.cardInner}>
                                <div className={styles.cardFront}>
                                    <div className={styles.categoryBadge}>{t.items[index].category}</div>
                                    <div className={styles.logoWrapper}>
                                        <Image 
                                            src={client.logo} 
                                            alt={client.name} 
                                            width={200} 
                                            height={100} 
                                            className={styles.logoImage} 
                                        />
                                    </div>
                                    <div className={styles.cardContent}>
                                        <h3 className={styles.cardTitle}>{client.name}</h3>
                                        <p className={styles.cardDesc}>{t.items[index].description}</p>
                                        {client.url ? (
                                            <a href={client.url} target="_blank" rel="noopener noreferrer" className={styles.visitButton}>
                                                {t.visit} <ExternalLink size={16} />
                                            </a>
                                        ) : (
                                            <span className={styles.comingSoon}>{t.comingSoon}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
