"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    // Only on desktop with mouse
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cursor = document.createElement("div");
    cursor.id = "cursor-hermes";
    cursor.style.cssText = `
      position: fixed; width: 10px; height: 10px;
      background: #00f2ff; border-radius: 50%;
      pointer-events: none; z-index: 99999;
      mix-blend-mode: difference;
      transition: width 0.2s, height 0.2s, background 0.2s;
      transform: translate(-50%, -50%);
    `;

    const follower = document.createElement("div");
    follower.id = "cursor-follower-hermes";
    follower.style.cssText = `
      position: fixed; width: 36px; height: 36px;
      border: 1.5px solid rgba(0, 242, 255, 0.3);
      border-radius: 50%; pointer-events: none;
      z-index: 99998;
      transition: width 0.3s, height 0.3s, border-color 0.3s;
      transform: translate(-50%, -50%);
    `;

    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + "px";
      cursor.style.top = mouseY + "px";
    });

    function animate() {
      followerX += (mouseX - followerX) * 0.1;
      followerY += (mouseY - followerY) * 0.1;
      follower.style.left = followerX + "px";
      follower.style.top = followerY + "px";
      requestAnimationFrame(animate);
    }
    animate();

    // Hover effect on interactive elements
    document.querySelectorAll("a, button, .interactive, [data-cursor-hover]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.style.width = "30px";
        cursor.style.height = "30px";
        cursor.style.background = "transparent";
        follower.style.width = "50px";
        follower.style.height = "50px";
        follower.style.borderColor = "#00f2ff";
      });
      el.addEventListener("mouseleave", () => {
        cursor.style.width = "10px";
        cursor.style.height = "10px";
        cursor.style.background = "#00f2ff";
        follower.style.width = "36px";
        follower.style.height = "36px";
        follower.style.borderColor = "rgba(0, 242, 255, 0.3)";
      });
    });

    return () => {
      cursor.remove();
      follower.remove();
    };
  }, []);

  return null;
}
