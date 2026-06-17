"use client";

import React from "react";
import { Check, Headset } from "lucide-react";
import styles from "./PricingSection.module.css";

const plans = [
    {
        name: "Plan Emprendedor",
        price: "350",
        desc: "Ideal para nuevos proyectos que buscan establecer su presencia online.",
        features: [
            "Página web One Page informativa",
            "Registro de dominio incluido",
            "Hosting básico + CPanel",
            "Certificado SSL",
            "1 correo corporativo",
        ],
    },
    {
        name: "Plan Profesional",
        price: "650",
        desc: "Para empresas que requieren mayor comunicación y presencia.",
        popular: true,
        features: [
            "Sitio web multi-página (5 secciones)",
            "Registro de dominio incluido",
            "Hosting de alto rendimiento",
            "Certificado SSL",
            "Hasta 5 correos corporativos",
        ],
    },
    {
        name: "Plan Business Plus",
        price: "1500",
        desc: "Solución completa para E-commerce o gestión empresarial.",
        features: [
            "Web avanzada con E-commerce",
            "Integración con otros sistemas",
            "Registro de dominio + Hosting premium",
            "Certificado SSL",
            "Hasta 20 correos corporativos",
        ],
    },
];

export default function PricingSection() {
    return (
        <section id="planes" className={styles.pricing}>
            <div className="container">
                <div className={`${styles.header} scroll-fade-up`}>
                    <span className={styles.badge}>
                        <span className={styles.badgeLine} />
                        Ofertas
                    </span>
                    <h2 className={styles.title}>
                        Planes <span className={styles.highlight}>Especiales</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Soluciones diseñadas para impulsar tu negocio al siguiente nivel.
                    </p>
                </div>

                <div className={styles.grid}>
                    {plans.map((plan, i) => (
                        <div
                            key={plan.name}
                            className={`${styles.card} ${plan.popular ? styles.popular : ""} scroll-scale stagger-${i + 1}`}
                        >
                            {plan.popular && <span className={styles.popularBadge}>Más Popular</span>}
                            <h3 className={styles.planName}>{plan.name}</h3>
                            <div className={styles.priceWrapper}>
                                <span className={styles.currency}>$</span>
                                <span className={styles.price}>{plan.price}</span>
                                <span className={styles.period}>inversión única</span>
                            </div>
                            <p className={styles.desc}>{plan.desc}</p>
                            <ul className={styles.features}>
                                {plan.features.map((f, j) => (
                                    <li key={j} className={styles.featItem}>
                                        <Check size={18} className={styles.check} />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <button className={styles.cta}>Solicitar</button>
                        </div>
                    ))}
                </div>

                <div className={`${styles.support} scroll-fade-up`}>
                    <div className={styles.supportCard}>
                        <div className={styles.supportInfo}>
                            <div className={styles.supportIcon}>
                                <Headset size={28} />
                            </div>
                            <div>
                                <h3 className={styles.supportTitle}>Gestión y Soporte Técnico</h3>
                                <p className={styles.supportText}>
                                    En Adriel&apos;s Systems nos encargamos de que tu plataforma siempre esté operativa.
                                </p>
                            </div>
                        </div>
                        <div className={styles.supportPrice}>
                            <span className={styles.supportLabel}>Tarifa Mensual</span>
                            <span className={styles.supportRange}>$30 – $200</span>
                            <span className={styles.supportNote}>Escalable según complejidad</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
