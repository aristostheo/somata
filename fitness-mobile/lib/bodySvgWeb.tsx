import React from "react";
import Svg from "react-native-svg";
export * from "react-native-svg";

const WebBodySvg = React.forwardRef<React.ComponentRef<typeof Svg>, React.ComponentProps<typeof Svg> & { accessible?: boolean; accessibilityLabel?: string; accessibilityRole?: string; collapsable?: boolean }>(
  ({ accessible, accessibilityLabel, accessibilityRole, collapsable: _collapsable, ...props }, ref) => (
    <Svg {...props} ref={ref} role={accessibilityRole === "image" ? "img" : accessible ? "img" : undefined} aria-label={accessibilityLabel} />
  )
);
WebBodySvg.displayName = "WebBodySvg";
export default WebBodySvg;
