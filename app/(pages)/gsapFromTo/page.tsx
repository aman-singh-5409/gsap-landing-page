"use client";

import Screen from "@/app/(components)/Screen";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapFromTo = () => {
  useGSAP(() => {
    gsap.fromTo(
      "#box",
      {
        x: 0,
        rotation: 0,
        borderRadius: "0%",
      },
      {
        x: 500,
        repeat: -1,
        yoyo: true,
        borderRadius: "100%",
        rotation: 360,
        duration: 2,
        ease: "bounce.out",
      },
    );
  }, []);

  return (
    <Screen className="flex flex-col gap-10">
      <h1 className="text-6xl">GsapFrom</h1>
      <div id="box" className="w-32 h-32 bg-blue-500 rounded-xl" />
    </Screen>
  );
};

export default GsapFromTo;
