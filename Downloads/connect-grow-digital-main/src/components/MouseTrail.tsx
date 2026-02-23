import { useEffect, useRef } from "react";

const MouseTrail = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const points = useRef<Array<{ x: number; y: number; age: number; hue: number; velocityX: number }>>([]);
    const animationFrameId = useRef<number>();
    const hueRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        const handleMouseMove = (e: MouseEvent) => {
            // Add multiple points for smoother feel if moving fast? 
            // Just one per event is natural for "trail"
            points.current.push({
                x: e.clientX,
                y: e.clientY,
                age: 0,
                hue: hueRef.current,
                velocityX: (Math.random() - 0.5) * 0.5 // Slight drift for organic feel
            });
        };
        window.addEventListener("mousemove", handleMouseMove);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Cycle rainbow hue continuously
            hueRef.current = (hueRef.current + 2) % 360;

            // Blur for that soft "jellyfish" bio-luminescence look
            ctx.shadowBlur = 8;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            // Update points
            points.current.forEach(p => {
                p.age += 1;
                p.y -= 0.5; // Float UP like a jellyfish/bubble
                p.x += p.velocityX; // Organic drift
            });

            // Remove old points
            const maxAge = 30;
            points.current = points.current.filter(p => p.age < maxAge);

            // Draw the ribbon segments
            if (points.current.length > 1) {
                for (let i = 0; i < points.current.length - 1; i++) {
                    const p1 = points.current[i];
                    const p2 = points.current[i + 1];

                    // Interpolate age for width
                    // New points (low age) = thick
                    const width = (1 - p1.age / maxAge) * 8;
                    if (width < 0) continue;

                    ctx.lineWidth = width;
                    ctx.strokeStyle = `hsl(${p1.hue}, 100%, 50%)`;
                    ctx.shadowColor = `hsl(${p1.hue}, 100%, 50%)`;

                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }

            animationFrameId.current = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", resizeCanvas);
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        }
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[100]" />;
};

export default MouseTrail;
