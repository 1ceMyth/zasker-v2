import React, { useEffect, useRef } from 'react';

export function AnimatedBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas dimensions
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle system for a subtle magic dust effect
        const particles: { x: number; y: number; s: number; vx: number; vy: number; a: number, c: string }[] = [];
        const particleCount = 60;

        // Purple, Violet, and Indigo
        const colors = [
            '168, 85, 247', // Purple-500
            '139, 92, 246', // Violet-500
            '99, 102, 241'  // Indigo-500
        ];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                s: Math.random() * 2 + 1, // smaller, softer size
                vx: (Math.random() - 0.5) * 0.3, // slow drift x
                vy: (Math.random() - 0.5) * 0.3, // slow drift y
                a: Math.random() * 0.4 + 0.1, // alpha
                c: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        let animationFrameId: number;

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw and update particles
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around screen
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.c}, ${p.a})`;
                ctx.fill();

                // Add subtle glow
                ctx.shadowBlur = 8;
                ctx.shadowColor = `rgba(${p.c}, ${p.a * 1.5})`;
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
            {/* Subtle base gradient overlays */}
            <div className="absolute inset-0 bg-background/80 dark:bg-background/90 mix-blend-overlay"></div>

            {/* Animated soft orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-[100px] animate-blob mix-blend-multiply dark:mix-blend-screen"></div>
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen"></div>
            <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen"></div>

            {/* And the canvas magic dust over the orbs */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full opacity-60 dark:opacity-80"
            />
        </div>
    );
}
