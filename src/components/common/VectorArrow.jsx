/**
 * VectorArrow component for rendering dynamic force vectors in SVG
 */
export const VectorArrow = ({
  x = 0,
  y = 0,
  magnitude = 50, // pixel magnitude length or scaled value
  angleDeg = 0,   // 0 = pointing right, 90 = pointing up, 180 = left, 270 = down
  color = '#2563eb',
  label = 'F',
  valueText = '',
  showComponents = false,
  componentColor = '#94a3b8',
  strokeWidth = 3,
  fontSize = 12
}) => {
  const angleRad = (angleDeg * Math.PI) / 180;
  const dx = magnitude * Math.cos(angleRad);
  const dy = -magnitude * Math.sin(angleRad); // SVG y is inverted

  const endX = x + dx;
  const endY = y + dy;

  // Arrowhead math
  const headLen = Math.min(12, Math.max(6, magnitude * 0.2));
  const arrowAngle = Math.atan2(dy, dx);
  const arrowAngle1 = arrowAngle - Math.PI / 6;
  const arrowAngle2 = arrowAngle + Math.PI / 6;

  const hx1 = endX - headLen * Math.cos(arrowAngle1);
  const hy1 = endY - headLen * Math.sin(arrowAngle1);
  const hx2 = endX - headLen * Math.cos(arrowAngle2);
  const hy2 = endY - headLen * Math.sin(arrowAngle2);

  // Label position
  const labelOffsetX = 15 * Math.cos(arrowAngle + Math.PI / 4);
  const labelOffsetY = 15 * Math.sin(arrowAngle + Math.PI / 4);
  const labelX = endX + labelOffsetX;
  const labelY = endY + labelOffsetY;

  return (
    <g className="vector-arrow transition-all duration-150">
      {/* Component Vectors if enabled */}
      {showComponents && Math.abs(dx) > 1 && Math.abs(dy) > 1 && (
        <>
          {/* X Component */}
          <line
            x1={x}
            y1={y}
            x2={endX}
            y2={y}
            stroke={componentColor}
            strokeWidth={1.5}
            strokeDasharray="4,4"
          />
          {/* Y Component */}
          <line
            x1={endX}
            y1={y}
            x2={endX}
            y2={endY}
            stroke={componentColor}
            strokeWidth={1.5}
            strokeDasharray="4,4"
          />
        </>
      )}

      {/* Main Vector Shaft */}
      <line
        x1={x}
        y1={y}
        x2={endX}
        y2={endY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Arrowhead */}
      <polygon
        points={`${endX},${endY} ${hx1},${hy1} ${hx2},${hy2}`}
        fill={color}
      />

      {/* Label and Value */}
      {label && (
        <text
          x={labelX}
          y={labelY}
          fill={color}
          fontSize={fontSize}
          fontWeight="bold"
          textAnchor="middle"
          dominantBaseline="central"
          className="select-none font-sans"
        >
          {label} {valueText ? `(${valueText})` : ''}
        </text>
      )}
    </g>
  );
};
