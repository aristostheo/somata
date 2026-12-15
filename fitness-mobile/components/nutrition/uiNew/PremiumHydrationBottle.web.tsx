import React, { useId } from "react";
import { View, type ViewStyle } from "react-native";
import Svg, { Defs, ClipPath, Path, Rect, LinearGradient, Stop } from "react-native-svg";

type BottleColors = {
  glass: string; glassInner: string; highlight: string;
  waterTop: string; waterMid: string; waterBottom: string; glow: string;
};

export function PremiumHydrationBottle({ width, height, currentMl, goalMl, style, colors }: {
  width: number; height: number; currentMl: number; goalMl: number;
  logTick?: number; lastDeltaMl?: number; style?: ViewStyle; colors: BottleColors;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const fill = goalMl > 0 ? Math.max(0, Math.min(1, currentMl / goalMl)) : 0;
  // Same neck, rounded shoulders and rounded base as the native Skia bottle.
  const outline = "M36 14 Q36 10 50 10 Q64 10 64 14 L64 38 C64 46 87 46 90 57 L90 172 Q90 190 73 190 L27 190 Q10 190 10 172 L10 57 C13 46 36 46 36 38 Z";
  const inner = "M40 16 Q50 13 60 16 L60 40 C60 49 83 49 86 60 L86 171 Q86 185 72 185 L28 185 Q14 185 14 171 L14 60 C17 49 40 49 40 40 Z";
  const y = 185 - 170 * fill;
  return (
    <View accessibilityRole="image" accessibilityLabel={`Hydration: ${currentMl} of ${goalMl} millilitres`} style={[{ width, height }, style]}>
      <Svg width={width} height={height} viewBox="0 0 100 200">
        <Defs>
          <ClipPath id={id+"clip"}><Path d={inner}/></ClipPath>
          <LinearGradient id={id+"water"} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#c8f0ff" stopOpacity={0.95}/>
            <Stop offset="0.48" stopColor="#78c8ff" stopOpacity={0.85}/>
            <Stop offset="1" stopColor="#3c96ff" stopOpacity={0.85}/>
          </LinearGradient>
          <LinearGradient id={id+"glass"} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#78c8ff" stopOpacity={0.20}/>
            <Stop offset="0.5" stopColor="#ffffff" stopOpacity={0.04}/>
            <Stop offset="1" stopColor="#3c96ff" stopOpacity={0.18}/>
          </LinearGradient>
        </Defs>
        <Path d={outline} fill={`url(#${id}glass)`} stroke={colors.glass || "#78c8ff"} strokeWidth={2}/>
        {fill > 0 && <Path clipPath={`url(#${id}clip)`} d={`M 10 ${y} Q 50 ${y-4} 90 ${y} L 90 190 L 10 190 Z`} fill={`url(#${id}water)`}/>}
        {fill > 0 && fill < 1 && <Path clipPath={`url(#${id}clip)`} d={`M 10 ${y} Q 50 ${y-4} 90 ${y}`} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={1.5} fill="none"/>}
        <Path d={inner} stroke={colors.highlight || "#ffffff"} strokeOpacity={0.5} strokeWidth={1} fill="none"/>
        <Rect x="21" y="64" width="7" height="105" rx="3.5" fill="#ffffff" opacity={0.13}/>
      </Svg>
    </View>
  );
}
