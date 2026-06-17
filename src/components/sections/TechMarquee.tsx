"use client";

import React from "react";
import styles from "./TechMarquee.module.css";

const techs = [
    "React", "Next.js", "TypeScript", "Node.js", "Docker",
    "Kubernetes", "PostgreSQL", "Redis", "Nginx", "GitHub Actions",
    "React", "Next.js", "TypeScript", "Node.js", "Docker",
    "Kubernetes", "PostgreSQL", "Redis", "Nginx", "GitHub Actions",
];

export default function TechMarquee() {
    return (
        <section className={styles.marquee} aria-hidden="true">
            <div className={styles.track}>
                {techs.map((tech, i) => (
                    <span key={i} className={styles.item}>
                        <span className={styles.dot} />
                        {tech}
                    </span>
                ))}
            </div>
        </section>
    );
}
