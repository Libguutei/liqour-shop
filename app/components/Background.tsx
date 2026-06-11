import Image from "next/image";

export const BackgroundHero = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Image
        src="/img/zurag.png"
        alt="Liquor Store Hero Background"
        fill
        priority
        className="object-cover object-right md:object-center select-none pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
    </div>
  );
};
