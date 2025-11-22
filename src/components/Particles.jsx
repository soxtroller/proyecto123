import React, { useEffect, useRef } from "react";

export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // ⭐ CANTIDAD AMPLIFICADA
    const count = Math.round((w * h) / 18000) + 80;

    const particles = [];
    const colorsDark = ["#FFD700", "#FFC300", "#FFEA00"];
    const colorsLight = ["#00c8ff", "#00a3ff", "#00e0ff"];

    const pickColor = () => {
      const theme = document.documentElement.getAttribute("data-theme");
      return theme === "light"
        ? colorsLight[Math.floor(Math.random() * colorsLight.length)]
        : colorsDark[Math.floor(Math.random() * colorsDark.length)];
    };

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 0.6 + 0.2;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.color = pickColor();
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.y > h) {
          this.y = -10;
          this.x = Math.random() * w;
          this.color = pickColor();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // crear partículas iniciales
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
      }}
    ></canvas>
  );
}
