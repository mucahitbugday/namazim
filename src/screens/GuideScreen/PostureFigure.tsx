import React from 'react';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { Gender, PostureId, postureShapes } from '../../guide';

/** Bir namaz hareketinin yandan çizimi (kıble sağ tarafta) */
export function PostureFigure({
  posture,
  gender,
  size = 120,
}: {
  posture: PostureId;
  gender: Gender;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="4 4 92 94">
      {postureShapes(posture, gender).map((shape, index) => {
        switch (shape.type) {
          case 'line':
            return (
              <Line
                key={index}
                x1={shape.x1}
                y1={shape.y1}
                x2={shape.x2}
                y2={shape.y2}
                stroke={shape.color}
                strokeWidth={shape.width}
                strokeLinecap="round"
                strokeDasharray={shape.dashed ? '2 2' : undefined}
              />
            );
          case 'circle':
            return (
              <Circle
                key={index}
                cx={shape.cx}
                cy={shape.cy}
                r={shape.r}
                fill={shape.color}
              />
            );
          case 'path':
            return (
              <Path
                key={index}
                d={shape.d}
                fill={shape.fill ?? 'none'}
                stroke={shape.stroke ?? 'none'}
                strokeWidth={shape.width ?? 0}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
        }
        return null;
      })}
    </Svg>
  );
}
