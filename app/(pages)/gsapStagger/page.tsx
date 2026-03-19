"use client";

import Screen from "@/app/(components)/Screen";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapStagger = () => {
  useGSAP(() => {
    gsap.to(".box", {
      y: 500,
      repeat: -1,
      repeatDelay: 1,
      yoyo: true,
      borderRadius: "100%",
      rotation: 360,
      duration: 2,
      opacity: 0.1,
      ease: "power1.inOut",
      stagger: {
        amount: 1.5,
        axis: "x",
        ease: "circ.inOut",
        from: "random",
      },
    });
  }, []);

  return (
    <Screen className="flex flex-col gap-10 overflow-hidden">
      <h1 className="text-6xl">GsapStagger</h1>
      <div className="flex gap-2">
        <div className="box w-24 h-24 bg-teal-100 rounded-xl" />
        <div className="box w-24 h-24 bg-teal-200 rounded-xl" />
        <div className="box w-24 h-24 bg-teal-300 rounded-xl" />
        <div className="box w-24 h-24 bg-teal-400 rounded-xl" />
        <div className="box w-24 h-24 bg-teal-500 rounded-xl" />
        <div className="box w-24 h-24 bg-teal-600 rounded-xl" />
        <div className="box w-24 h-24 bg-teal-700 rounded-xl" />
      </div>
    </Screen>
  );
};

export default GsapStagger;
