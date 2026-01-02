import { Dimensions, PixelRatio, Platform } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Guideline sizes are based on standard iPhone 11/12 screen mobile device
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

// Responsive breakpoints
const isSmallScreen = SCREEN_WIDTH < 375;
const isWideScreen = SCREEN_WIDTH > 600;
const isTablet = SCREEN_WIDTH >= 768; // Aligned with web 'md' breakpoint
const isLargeTablet = SCREEN_WIDTH >= 1024; // Aligned with web 'lg' breakpoint

// Cap the scale factor for wide screens to prevent elements from getting too large
let scaleMultiplier;
if (isLargeTablet) {
  scaleMultiplier = 1.4;
} else if (isTablet) {
  scaleMultiplier = 1.3;
} else if (isWideScreen) {
  scaleMultiplier = 1.2;
} else if (isSmallScreen) {
  scaleMultiplier = SCREEN_WIDTH / guidelineBaseWidth;
} else {
  scaleMultiplier = SCREEN_WIDTH / guidelineBaseWidth;
}

const scale = (size: number) => {
  const result = scaleMultiplier * size;
  if (Platform.OS === "web") {
    return result;
  }
  return Math.round(PixelRatio.roundToNearestPixel(result));
};

const verticalScale = (size: number) =>
  (SCREEN_HEIGHT / guidelineBaseHeight) * size;

const moderateScale = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

/**
 * Returns a pixel-perfect font size based on device density
 */
const normalizeFont = (size: number) => {
  const newSize = scaleMultiplier * size;
  if (Platform.OS === "ios") {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else if (Platform.OS === "web") {
    return newSize; // Web handles its own scaling well
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

const MAX_CONTENT_WIDTH = 600;
const CONTENT_WIDTH = isWideScreen ? MAX_CONTENT_WIDTH : SCREEN_WIDTH;

/**
 * Returns responsive padding based on screen size
 */
const getResponsivePadding = () => {
  if (isLargeTablet) return 32;
  if (isTablet) return 24;
  if (isWideScreen) return 20;
  return 16;
};

/**
 * Returns responsive spacing based on screen size
 */
const getResponsiveSpacing = (baseSize: number) => {
  if (isLargeTablet) return baseSize * 1.5;
  if (isTablet) return baseSize * 1.3;
  if (isWideScreen) return baseSize * 1.2;
  return baseSize;
};

export {
  scale,
  verticalScale,
  moderateScale,
  normalizeFont,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  isWideScreen,
  isTablet,
  isLargeTablet,
  isSmallScreen,
  CONTENT_WIDTH,
  getResponsivePadding,
  getResponsiveSpacing,
};

export type ResponsiveBreakpoint =
  | "small"
  | "medium"
  | "wide"
  | "tablet"
  | "largeTablet";

export const getBreakpoint = (): ResponsiveBreakpoint => {
  if (isLargeTablet) return "largeTablet";
  if (isTablet) return "tablet";
  if (isWideScreen) return "wide";
  if (isSmallScreen) return "small";
  return "medium";
};
