const Marquee = ({ children, speed = 40, reverse = false }) => {
  return (
    <div className="overflow-hidden whitespace-nowrap w-full flex flex-row" aria-hidden="true">
      <div
        className="marquee-track flex shrink-0"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex items-center gap-4 shrink-0">{children}</div>
      </div>
      <div
        className="marquee-track flex shrink-0"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex items-center gap-4 shrink-0">{children}</div>
      </div>
    </div>
  );
};

export default Marquee;
