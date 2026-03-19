"use client";

import Screen from "@/app/(components)/Screen";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const GsapScrollTrigger = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (!scrollRef.current) return;

    const boxes = gsap.utils.toArray(scrollRef.current.children);

    boxes.forEach((box) => {
      gsap.to(box as any, {
        x: 150,
        rotation: 360,
        borderRadius: "100%",
        scale: 1.5,
        scrollTrigger: {
          trigger: box as any,
          start: "bottom bottom",
          end: "top 5%",
          scrub: true,
        },
        ease: "power1.inOut",
      });
    });
  }, []);

  return (
    <Screen>
      <h1 className="text-6xl mb-[1000]">GsapScrollTrigger</h1>
      <div
        ref={scrollRef}
        className="flex flex-col items-center p-5 h-screen gap-2"
      >
        <div className="box w-24 h-24 bg-green-500 rounded-xl" />
        <div className="box w-24 h-24 bg-yellow-200 rounded-xl" />
      </div>
    </Screen>
  );
};

export default GsapScrollTrigger;
