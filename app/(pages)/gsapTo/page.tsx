"use client";

import Screen from "@/app/(components)/Screen";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapTo = () => {
  useGSAP(() => {
    gsap.to("#box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      rotate: 180,
      duration: 2,
      ease: 'elastic'
    });
  }, []);

  return (
    <Screen className="flex flex-col gap-10">
      <h1 className="text-6xl">GsapTo</h1>
      <div id="box" className="w-32 h-32 bg-violet-700 rounded-xl" />
    </Screen>
  );
};

export default GsapTo;
