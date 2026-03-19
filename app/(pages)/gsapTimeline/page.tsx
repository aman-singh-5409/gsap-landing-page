"use client";

import Screen from "@/app/(components)/Screen";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapTimeline = () => {
  const timeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    yoyo: true,
  });

  useGSAP(() => {
    timeline.to("#box", {
      x: 500,
      borderRadius: "100%",
      rotation: 360,
      duration: 2,
      ease: "power1.inOut",
    });

    timeline.to("#box", {
      scale: 10,
      duration: 2,
      ease: "back.inOut",
      opacity: 0.5,
    });
  }, []);

  const handlePlayPause = () => {
    if (timeline.paused()) {
      timeline.play();
    } else {
      timeline.pause();
    }
  };

  return (
    <Screen className="flex flex-col gap-10 overflow-hidden">
      <h1 className="text-6xl">GsapTimeline</h1>
      <button
        onClick={handlePlayPause}
        className="bg-gray-500 hover:opacity-90 cursor-pointer w-fit px-4 py-2 rounded-lg"
        type="button"
      >
        Play / Pause
      </button>
      <div id="box" className="w-32 h-32 bg-red-500 rounded-xl" />
    </Screen>
  );
};

export default GsapTimeline;
