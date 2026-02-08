export default function HeroHeadLineSection() {
  return (
    <h1
      className="
      pl-10
        font-['Anek_Tamil:ExtraBold',sans-serif]
        font-extrabold
        uppercase
        text-black
        leading-[1.1]
        tracking-tight
        text-[clamp(2.5rem,6vw,7rem)]
      "
      style={{ fontVariationSettings: "'wdth' 100" }}
    >
      <span>{`Train Hard. Live `}</span>
      <span className="block sm:inline text-[#808dfd]">Better</span>
    </h1>
  );
}
