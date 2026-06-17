"use client";

import React from "react";
import styles from "./StatsSection.module.css";

export default function StatsSection() {
    return (
        <section className={styles.stats} aria-label="Estadísticas">
            <div className={`container ${styles.grid}`}>
                <div className={`${styles.card} scroll-scale`}>
                    <span className={styles.number}>+200</span>
                    <span className={styles.label}>Proyectos Entregados</span>
                </div>
                <div className={`${styles.card} scroll-scale stagger-2`}>
                    <span className={styles.number}>+50</span>
                    <span className={styles.label}>Clientes Activos</span>
                </div>
                <div className={`${styles.card} scroll-scale stagger-3`}>
                    <span className={styles.number}>13</span>
                    <span className={styles.label}>Años de Innovación</span>
                </div>
                <div className={`${styles.card} scroll-scale stagger-4`}>
                    <span className={styles.number}>8</span>
                    <span className={styles.label}>Países</span>
                </div>
            </div>
        </section>
    );
}
