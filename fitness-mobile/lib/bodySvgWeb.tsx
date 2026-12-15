import React from "react";
export * from "react-native-svg";

// This adapter is resolved only for the body-highlighter dependency on web.
// Direct SVG elements avoid react-native-svg reintroducing responder handlers.
function domProps(input: Record<string, any>, interactive = false) {
  const { onPress, onPressIn, onPressOut, onLongPress, accessible,
    accessibilityLabel, accessibilityRole, accessibilityHint, collapsable,
    focusable, ...rest } = input;
  for (const name of Object.keys(rest)) {
    if (/^on(?:Responder|StartShouldSetResponder|MoveShouldSetResponder)/.test(name)) delete rest[name];
  }
  if (accessibilityLabel != null) rest["aria-label"] = accessibilityLabel;
  if (accessibilityRole === "image") rest.role = "img";
  if (interactive && typeof onPress === "function") {
    rest.onClick = onPress;
    rest.role = "button";
    rest.tabIndex = 0;
    rest.style = { ...rest.style, cursor: "pointer" };
    rest.onKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onPress(event);
      }
    };
  }
  return rest;
}
const WebBodySvg = React.forwardRef<SVGSVGElement, any>((props, ref) =>
  React.createElement("svg", { ...domProps(props), ref }));
WebBodySvg.displayName = "WebBodySvg";
export const Path = React.forwardRef<SVGPathElement, any>((props, ref) =>
  React.createElement("path", { ...domProps(props, true), ref }));
Path.displayName = "WebBodyPath";
export const G = React.forwardRef<SVGGElement, any>((props, ref) =>
  React.createElement("g", { ...domProps(props, true), ref }));
G.displayName = "WebBodyGroup";
export { WebBodySvg as Svg };
export default WebBodySvg;
