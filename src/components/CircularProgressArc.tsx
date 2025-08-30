import React from "react";

interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trailColor?: string;
  color2?: string;
  color3?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  size = 120,
  strokeWidth = 14,
  color,
  color2 = "red",
  color3 = "white",
  trailColor = "#ede9fe",
}) => {
  const radius = (size - strokeWidth) / 2;

  // Convert angle to cartesian coords
  const polarToCartesian = (angle: number, r: number = radius) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: size / 2 + r * Math.cos(rad),
      y: size / 2 + r * Math.sin(rad),
    };
  };

  // Arc start/end angles
  const startAngle = -90;
  const endAngle = startAngle + (360 * percentage) / 100;

  const start = polarToCartesian(startAngle);
  const end = polarToCartesian(endAngle);
  const endInner = polarToCartesian(endAngle, radius - strokeWidth * 0.5); // shrink inside
  const startInner = polarToCartesian(startAngle, radius - strokeWidth * 0.5);
  // Arc path string
  const largeArcFlag = percentage > 50 ? 1 : 0;
  const d = [
    "M", start.x, start.y,
    "A", radius, radius, 0, largeArcFlag, 1, end.x, end.y
  ].join(" ");

  // Helper: draw a filled quarter-arc sector
  const quarterArc = (cx: number, cy: number, size: number, rotation: number) => {
    const r = size / 2;
    const sAngle = rotation;
    const eAngle = rotation + 97;

    const start = {
      x: cx + r * Math.cos((sAngle * Math.PI) / 180),
      y: cy + r * Math.sin((sAngle * Math.PI) / 180),
    };

    const end = {
      x: cx + r * Math.cos((eAngle * Math.PI) / 180),
      y: cy + r * Math.sin((eAngle * Math.PI) / 180),
    };

    return `
      M ${cx},${cy}
      L ${start.x},${start.y}
      A ${r},${r} 0 0,1 ${end.x},${end.y}
      Z
    `;
  };

  // Helper: draw a filled quarter-arc sector
const quarterArc2 = (
  cx: number,
  cy: number,
  size: number,
  rotation: number,
  direction: 1 | -1 = 1
) => {
  const r = size / 2;
  const sAngle = rotation;
  const eAngle = rotation - direction * 100; // sweep 90° either way

  const start = {
    x: cx + r * Math.cos((sAngle * Math.PI) / 180),
    y: cy + r * Math.sin((sAngle * Math.PI) / 180),
  };

  const end = {
    x: cx + r * Math.cos((eAngle * Math.PI) / 180),
    y: cy + r * Math.sin((eAngle * Math.PI) / 180),
  };

  return `
    M ${cx},${cy}
    L ${start.x},${start.y}
    A ${r},${r} 0 0,${direction === 1 ? 1 : 0} ${end.x},${end.y}
    Z
  `;
};


  return (
    <svg width={size} height={size}>
      {/* Background trail */}
      <circle
        stroke={trailColor}
        fill="transparent"
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />

      {/* Progress arc */}
      <path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
      />

      {/* Head marker */}
      <path
        d={quarterArc2(startInner.x, startInner.y, strokeWidth * 1.95, startAngle, -1)}
        fill={color3}
      />

      {/* Tail marker (moved inward) */}
      <path
        d={quarterArc(endInner.x, endInner.y, strokeWidth * 2.05, endAngle)}
        fill={color}
      />

      {/* Center text */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".3em"
        fontSize={size * 0.18}
        fill="gray"
      >
         {percentage.toString().padStart(2, "0")}%
      </text>
    </svg>
  );
};

export default CircularProgress;
