const Marquee = ({ children, speed = 40, reverse = false }) => {
  return (
    <div className="overflow-hidden whitespace-nowrap" aria-hidden="true">
      <div
        className="marquee-track"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {/* Duplicate for seamless loop */}
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
        <span className="flex items-center">{children}</span>
      </div>
    </div>
  );
};

export default Marquee;
