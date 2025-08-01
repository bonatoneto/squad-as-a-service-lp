"use client";

import React, { useEffect, useRef } from "react";

import { cn } from "@/utils/cn";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

interface DynamicCardProps {
  images: string[];
  className?: string;
}

export default function DynamicCard({ images, className }: DynamicCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Define a timeline para alternar imagens
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "-200px center", // Quando o topo do card está no centro da tela
        end: "bottom center", // Até o final do card
        scrub: true, // Sincroniza com o scroll
        onLeave: () => {
          // Mantém a última imagem visível
          gsap.to(imageRefs.current[images.length - 1], { opacity: 1 });
        },
        onLeaveBack: () => {
          // Mantém a primeira imagem visível ao rolar para cima
          gsap.to(imageRefs.current[0], { opacity: 1 });
        },
      },
    });

    // Adiciona animações de opacidade para cada imagem
    images.forEach((_, index) => {
      if (index === images.length - 1) {
        // Última imagem permanece visível ao final
        timeline.to(imageRefs.current[index], { opacity: 1, duration: 0.7 });
      } else {
        // Animação para as imagens intermediárias
        timeline
          .to(imageRefs.current[index], { opacity: 1, duration: 0.7 }) // Mostra a imagem
          .to(imageRefs.current[index], { opacity: 0, duration: 0.7 }, "+=1"); // Oculta após 1 segundo
      }
    });

    return () => {
      ScrollTrigger.killAll(); // Remove os triggers ao desmontar o componente
    };
  }, [images]);

  return (
    <div ref={containerRef} className={cn("relative w-full h-[241px] overflow-hidden", className)}>
      {images.map((image, index) => (
        <div
          key={index}
          ref={(el) => {
            imageRefs.current[index] = el!;
          }}
          className="absolute w-full h-full bg-center bg-no-repeat bg-contain"
          style={{
            backgroundImage: `url(${image})`,
            opacity: index === 0 ? 1 : 0,
          }}
        />
      ))}
    </div>
  );
}
