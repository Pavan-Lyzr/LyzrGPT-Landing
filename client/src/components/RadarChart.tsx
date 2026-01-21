import { motion } from "framer-motion";

export function RadarChart() {
  const size = 300;
  const center = size / 2;
  const radius = 100;
  
  // 6 points for hexagon
  const points = [
    { label: "Results-driven", angle: 0 },
    { label: "Meticulous", angle: 60 },
    { label: "Collaborative", angle: 120 },
    { label: "Customer-oriented", angle: 180 },
    { label: "Principled", angle: 240 },
    { label: "Adaptable", angle: 300 },
  ];

  const getCoordinates = (angle: number, r: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  const polyPoints = points.map(p => {
    const coords = getCoordinates(p.angle, radius);
    return `${coords.x},${coords.y}`;
  }).join(" ");

  // Full score shape
  const scorePoints = points.map(p => {
    // Randomized high scores for "Lyzr" effect
    const score = 0.8 + Math.random() * 0.2; 
    const coords = getCoordinates(p.angle, radius * score);
    return `${coords.x},${coords.y}`;
  }).join(" ");

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Background Grid */}
        {[0.2, 0.4, 0.6, 0.8, 1].map((scale, i) => (
          <polygon
            key={i}
            points={points.map(p => {
              const c = getCoordinates(p.angle, radius * scale);
              return `${c.x},${c.y}`;
            }).join(" ")}
            fill="none"
            stroke="#E3D0C2"
            strokeWidth="1"
            className="opacity-50"
          />
        ))}

        {/* Axis Lines */}
        {points.map((p, i) => {
          const start = getCoordinates(p.angle, 0);
          const end = getCoordinates(p.angle, radius);
          const labelPos = getCoordinates(p.angle, radius + 25);
          
          return (
            <g key={i}>
              <line 
                x1={start.x} y1={start.y} 
                x2={end.x} y2={end.y} 
                stroke="#E3D0C2" 
                strokeWidth="1" 
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[10px] uppercase tracking-wider fill-[#71514F] font-semibold"
                style={{ fontFamily: 'Noto Sans, sans-serif' }}
              >
                {p.label}
              </text>
            </g>
          );
        })}

        {/* Data Shape */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.8, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          points={scorePoints}
          fill="rgba(113, 81, 79, 0.2)"
          stroke="#71514F"
          strokeWidth="2"
        />
        
        {/* Data Points */}
        {scorePoints.split(" ").map((point, i) => {
          const [cx, cy] = point.split(",");
          return (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              fill="#71514F"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
            />
          );
        })}
      </svg>
    </div>
  );
}
