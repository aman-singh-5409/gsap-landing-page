import Screen from "./(components)/Screen";

export default function Home() {
  return (
    <Screen className="flex items-center justify-center flex-col gap-5">
      <h1 className="text-6xl font-semibold tracking-wider text-green-500 underline">
        Gsap
      </h1>
      <p className="text-xl tracking-wider">
        Create smooth animations in web apps and websites.
      </p>
    </Screen>
  );
}
