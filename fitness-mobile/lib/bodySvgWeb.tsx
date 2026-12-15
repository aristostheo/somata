import React from "react";
import Svg, { Path as NativePath } from "react-native-svg";
export * from "react-native-svg";

// Native responder handlers must not reach DOM SVG elements.
// Keep the SVG library's onPress handling, which supports browser clicks.
function cleanNativeProps(input: Record<string, any>) {
  const result = { ...input };
  for (const name of Object.keys(result)) {
    if (/^on(?:Responder|StartShouldSetResponder|MoveShouldSetResponder)/.test(name) ||
        ["accessible", "accessibilityLabel", "accessibilityRole", "collapsable", "focusable"].includes(name)) {
      delete result[name];
    }
  }
  if (input.accessibilityLabel != null) result["aria-label"] = input.accessibilityLabel;
  if (input.accessibilityRole === "image") result.role = "img";
  return result;
}

const WebBodySvg = React.forwardRef<React.ComponentRef<typeof Svg>, React.ComponentProps<typeof Svg>>(
  (props, ref) => <Svg {...cleanNativeProps(props)} ref={ref} />
);
WebBodySvg.displayName = "WebBodySvg";

export const Path = React.forwardRef<React.ComponentRef<typeof NativePath>, React.ComponentProps<typeof NativePath>>(
  (props, ref) => <NativePath {...cleanNativeProps(props)} ref={ref} />
);
Path.displayName = "WebBodyPath";

export default WebBodySvg;
