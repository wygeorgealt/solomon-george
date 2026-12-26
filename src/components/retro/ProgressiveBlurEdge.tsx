export function ProgressiveBlurEdge() {
  const layers = [
    { blur: "0.5px", mask: "linear-gradient(to bottom, black 0%, transparent 100%)", height: "100%" },
    { blur: "1.5px", mask: "linear-gradient(to bottom, black 0%, transparent 85%)", height: "85%" },
    { blur: "3px", mask: "linear-gradient(to bottom, black 0%, transparent 70%)", height: "70%" },
    { blur: "6px", mask: "linear-gradient(to bottom, black 0%, transparent 55%)", height: "55%" },
    { blur: "10px", mask: "linear-gradient(to bottom, black 0%, transparent 40%)", height: "40%" },
    { blur: "16px", mask: "linear-gradient(to bottom, black 0%, transparent 25%)", height: "25%" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-16"
    >
      {layers.map((layer, index) => (
        <div
          key={index}
          className="absolute inset-x-0 top-0"
          style={{
            height: layer.height,
            backdropFilter: `blur(${layer.blur})`,
            WebkitBackdropFilter: `blur(${layer.blur})`,
            maskImage: layer.mask,
            WebkitMaskImage: layer.mask,
          }}
        />
      ))}
    </div>
  );
}
