const items = [
  "Video Editing",
  "Graphic Design",
  "Content Strategy",
  "Retention Focused",
  "Brand Storytelling",
  "Motion Graphics",
  "Reels & Shorts",
  "YouTube Growth",
];

const Row = ({
  color,
  direction,
}: {
  color: "red" | "blue";
  direction: "left" | "right";
}) => {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`overflow-hidden py-3 md:py-4 ${
        color === "red" ? "stripe-red" : "stripe-blue"
      } ${direction === "left" ? "stripe-anim-left" : "stripe-anim-right"}`}
    >
      <div className="stripe-track">
        {loop.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
};

const StripeMarquee = () => {
  return (
    <section aria-hidden className="w-full -rotate-2 my-10 md:my-16">
      <Row color="red" direction="left" />
      <Row color="blue" direction="right" />
    </section>
  );
};

export default StripeMarquee;
