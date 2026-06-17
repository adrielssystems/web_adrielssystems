"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
    return (
        <section id="inicio" className={styles.hero}>
            <div className={styles.heroBg}>
                <div className={styles.heroGrid} aria-hidden="true" />
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={styles.heroGlow2} aria-hidden="true" />
            </div>
            <div className={styles.heroVignette} aria-hidden="true" />

            <div className={`container ${styles.content}`}>
                <div className={styles.contentInner}>
                    <div className={styles.brandTitle}>
                        Adriel's Systems
                    </div>

                    <h1 className={styles.title}>
                        <span className={styles.titleWord}>Soluciones</span>
                        <span className={styles.titleWord}><span className={styles.titleAccent}>Tecnológicas</span></span>
                        <span className={styles.titleWord}>a</span>
                        <span className={styles.titleWord}>tu</span>
                        <span className={styles.titleWord}>Medida</span>
                    </h1>

                    <span className={styles.badge}>Líderes en Innovación Digital</span>

                    <div className={styles.ctaWrapper}>
                        <Link href="#planes">
                            <button className={styles.primaryBtn}>Nuestras Ofertas</button>
                        </Link>
                        <button className={styles.secondaryBtn}>Saber Más</button>
                    </div>
                </div>
            </div>

            <div className={styles.scrollIndicator} aria-hidden="true">
                <div className={styles.scrollMouse} />
                <span>Scroll</span>
            </div>
        </section>
    );
}
