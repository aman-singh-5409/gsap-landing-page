"use client";

import Screen from "@/app/(components)/Screen";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapText = () => {
  useGSAP(() => {
    gsap.to("#text", {
      ease: "power1.inOut",
      opacity: 1,
      y: 0,
    });

    gsap.fromTo("#para", {
        opacity: 0,
        y: 20
    }, {
        opacity: 1,
        y: 0
    })
  }, []);

  return (
    <Screen className="flex flex-col gap-10">
      <h1 className="text-6xl">GsapText</h1>
      <h1 id="text" className="text-6xl opacity-0 translate-y-10">
        Gsap Animated Text
      </h1>
      <p id="para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo aut quasi quis assumenda, iste blanditiis officiis dolore eveniet, saepe non provident fugit rem laborum nostrum vel ratione quas nulla sapiente cupiditate sequi eaque totam amet? Eveniet nemo officiis suscipit, laboriosam iusto, cumque magnam fuga placeat voluptate et vel. Quod, ducimus.</p>
    </Screen>
  );
};

export default GsapText;
