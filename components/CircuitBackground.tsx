'use client';

import { useEffect, useRef } from 'react';

interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
}

export default function CircuitBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const nodesRef = useRef<Node[]>([]);
    const animRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Create circuit nodes
        const createNodes = () => {
            const nodes: Node[] = [];
            const count = Math.floor((window.innerWidth * window.innerHeight) / 18000);
            for (let i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                });
            }
            return nodes;
        };
        nodesRef.current = createNodes();

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', handleMouseMove);

        let frame = 0;
        const draw = () => {
            if (!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            frame++;

            const nodes = nodesRef.current;
            const mouse = mouseRef.current;

            nodes.forEach(node => {
                // Mouse repulsion
                const dx = node.x - mouse.x;
                const dy = node.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    node.vx += (dx / dist) * 0.5;
                    node.vy += (dy / dist) * 0.5;
                }

                // Damping
                node.vx *= 0.98;
                node.vy *= 0.98;

                node.x += node.vx;
                node.y += node.vy;

                // Wrap
                if (node.x < 0) node.x = canvas.width;
                if (node.x > canvas.width) node.x = 0;
                if (node.y < 0) node.y = canvas.height;
                if (node.y > canvas.height) node.y = 0;

                // Draw node
                ctx.beginPath();
                ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 240, 255, 0.5)';
                ctx.fill();
            });

            // Draw connections
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const maxDist = 120;

                    if (dist < maxDist) {
                        const alpha = (1 - dist / maxDist) * 0.3;

                        // Check if near mouse
                        const mx = (nodes[i].x + nodes[j].x) / 2 - mouse.x;
                        const my = (nodes[i].y + nodes[j].y) / 2 - mouse.y;
                        const mouseDist = Math.sqrt(mx * mx + my * my);
                        const boost = mouseDist < 150 ? 2 : 1;

                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);

                        // Circuit-style routing (L-shaped)
                        const midX = nodes[i].x;
                        const midY = nodes[j].y;
                        ctx.lineTo(midX, midY);
                        ctx.lineTo(nodes[j].x, nodes[j].y);

                        ctx.strokeStyle = `rgba(45, 156, 219, ${alpha * boost})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            // Pulse rings at random nodes every few frames
            if (frame % 120 === 0) {
                const n = nodes[Math.floor(Math.random() * nodes.length)];
                ctx.beginPath();
                ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            animRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0,
                opacity: 0.6,
            }}
        />
    );
}
