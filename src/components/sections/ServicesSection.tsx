"use client";

import React from "react";
import { Layout, Server, Cpu, Bot, Shield, RefreshCw } from "lucide-react";
import styles from "./ServicesSection.module.css";

const services = [
    {
        tag: "Web", number: "01",
        title: "Diseño y Desarrollo Web",
        desc: "Creamos sitios web de alto impacto, optimizados para conversión y velocidad con las tecnologías más modernas.",
        icon: <Layout size={24} />,
        size: "bentoTall",
    },
    {
        tag: "Cloud", number: "02",
        title: "Hosting Premium",
        desc: "Alojamiento ultra rápido con SSD NVMe, CDN global y soporte 24/7.",
        icon: <Server size={24} />,
        size: "",
    },
    {
        tag: "Infra", number: "03",
        title: "Servidores VPS",
        desc: "Recursos dedicados, acceso root y escalabilidad bajo demanda.",
        icon: <Cpu size={24} />,
        size: "",
    },
    {
        tag: "DevOps", number: "04",
        title: "DevOps & CI/CD",
        desc: "Automatizamos tus despliegues con Docker, Kubernetes y pipelines CI/CD. Tu equipo se enfoca en código, nosotros en la entrega.",
        icon: <RefreshCw size={24} />,
        size: "bentoWide",
    },
    {
        tag: "AI", number: "05",
        title: "Automatización e IA",
        desc: "Chatbots, asistentes virtuales y flujos de trabajo inteligentes con N8N, Redis y APIs.",
        icon: <Bot size={24} />,
        size: "",
    },
    {
        tag: "Security", number: "06",
        title: "Ciberseguridad",
        desc: "Auditorías, hardening y protección 24/7 para tu infraestructura crítica. Implementamos los más altos estándares de seguridad para mantener tus datos protegidos en todo momento.",
        icon: <Shield size={24} />,
        size: "bentoLarge",
    },
];

export default function ServicesSection() {
    return (
        <section id="servicios" className={styles.services}>
            <div className="container">
                <div className={`${styles.header} scroll-fade-up`}>
                    <span className={styles.badge}>
                        <span className={styles.badgeLine} />
                        Servicios
                    </span>
                    <h2 className={styles.title}>
                        Soluciones <span className={styles.highlight}>Integrales</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Todo lo que necesitas para llevar tu negocio al siguiente nivel.
                    </p>
                </div>

                <div className={styles.bentoGrid}>
                    {services.map((s, i) => (
                        <div
                            key={s.number}
                            className={`${styles.bentoItem} ${s.size ? styles[s.size] : ""} scroll-scale stagger-${Math.min(i + 1, 6)}`}
                        >
                            <div>
                                <span className={styles.bentoTag}>{s.tag}</span>
                                <div className={styles.bentoIcon}>{s.icon}</div>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </div>
                            <span className={styles.bentoNumber}>{s.number}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
