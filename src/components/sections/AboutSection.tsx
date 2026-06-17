"use client";

import React from "react";
import { Shield, Rocket, Star } from "lucide-react";
import styles from "./AboutSection.module.css";

export default function AboutSection() {
    return (
        <section id="nosotros" className={styles.about}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={`${styles.textSide} scroll-fade-up`}>
                        <span className={styles.badge}>
                            <span className={styles.badgeLine} />
                            Sobre Nosotros
                        </span>
                        <h2 className={styles.title}>
                            Más de 20 Años<br />
                            <span className={styles.highlight}>Liderando el Mercado</span>
                        </h2>
                        <p className={styles.desc}>
                            Adriel's Systems nació con la visión de simplificar la tecnología para las empresas. 
                            Hoy somos un referente internacional en soluciones de infraestructura, desarrollo y automatización, 
                            ayudando a cientos de clientes a escalar sus negocios en la era digital.
                        </p>

                        <div className={styles.bentoGrid}>
                            <div className={`${styles.bentoCard} scroll-scale stagger-1`}>
                                <div className={styles.bentoIcon}><Shield size={20} /></div>
                                <h3 className={styles.bentoTitle}>Tranquilidad y Seguridad</h3>
                                <p className={styles.bentoText}>Protegemos tu infraestructura con los más altos estándares.</p>
                            </div>
                            <div className={`${styles.bentoCard} scroll-scale stagger-2`}>
                                <div className={styles.bentoIcon}><Rocket size={20} /></div>
                                <h3 className={styles.bentoTitle}>Innovación Constante</h3>
                                <p className={styles.bentoText}>Implementamos las últimas tecnologías para mantenerte a la vanguardia.</p>
                            </div>
                            <div className={`${styles.bentoCard} ${styles.bentoCardWide} scroll-scale stagger-3`}>
                                <div className={styles.bentoIcon}><Star size={20} /></div>
                                <h3 className={styles.bentoTitle}>Éxito del Cliente</h3>
                                <p className={styles.bentoText}>Tu crecimiento es nuestro principal objetivo y motor. Cada solución está diseñada pensando en tus resultados.</p>
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.mediaSide} scroll-slide-right`}>
                        <div className={styles.videoWrapper}>
                            <div className={styles.videoOverlay} />
                            <video
                                src="/server.mp4"
                                className={styles.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                        </div>
                        <div className={styles.floatingCard}>
                            <span className={styles.cardNumber}>20+</span>
                            <span className={styles.cardLabel}>Años de Experiencia</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
