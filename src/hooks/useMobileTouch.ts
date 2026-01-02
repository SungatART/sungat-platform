import { useState, useEffect, useCallback, TouchEvent } from "react";

/**
 * Swipe Gesture Hook - Detects swipe gestures
 * @param onSwipeLeft - Callback for left swipe
 * @param onSwipeRight - Callback for right swipe
 * @param onSwipeUp - Callback for up swipe
 * @param onSwipeDown - Callback for down swipe
 * @param minSwipeDistance - Minimum distance for a swipe (default: 50px)
 */
export const useSwipe = (
  onSwipeLeft?: () => void,
  onSwipeRight?: () => void,
  onSwipeUp?: () => void,
  onSwipeDown?: () => void,
  minSwipeDistance = 50
) => {
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 });
  const [touchEnd, setTouchEnd] = useState({ x: 0, y: 0 });

  const onTouchStart = useCallback((e: TouchEvent) => {
    setTouchEnd({ x: 0, y: 0 });
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  }, []);

  const onTouchMove = useCallback((e: TouchEvent) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  }, []);

  const onTouchEnd = useCallback(() => {
    if (!touchStart.x || !touchEnd.x || !touchStart.y || !touchEnd.y) return;

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);

    if (isHorizontalSwipe) {
      const isLeftSwipe = distanceX > minSwipeDistance;
      const isRightSwipe = distanceX < -minSwipeDistance;

      if (isLeftSwipe && onSwipeLeft) {
        onSwipeLeft();
      }
      if (isRightSwipe && onSwipeRight) {
        onSwipeRight();
      }
    } else {
      const isUpSwipe = distanceY > minSwipeDistance;
      const isDownSwipe = distanceY < -minSwipeDistance;

      if (isUpSwipe && onSwipeUp) {
        onSwipeUp();
      }
      if (isDownSwipe && onSwipeDown) {
        onSwipeDown();
      }
    }
  }, [
    touchStart,
    touchEnd,
    minSwipeDistance,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
  ]);

  return { onTouchStart, onTouchMove, onTouchEnd };
};

/**
 * Long Press Hook - Detects long press gestures
 * @param callback - Function to call on long press
 * @param duration - Duration in ms to trigger long press (default: 500ms)
 */
export const useLongPress = (callback: () => void, duration = 500) => {
  const [startLongPress, setStartLongPress] = useState(false);

  useEffect(() => {
    let timerId: NodeJS.Timeout;

    if (startLongPress) {
      timerId = setTimeout(callback, duration);
    }

    return () => {
      clearTimeout(timerId);
    };
  }, [callback, duration, startLongPress]);

  const start = useCallback(() => {
    setStartLongPress(true);
  }, []);

  const stop = useCallback(() => {
    setStartLongPress(false);
  }, []);

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: stop,
    onTouchStart: start,
    onTouchEnd: stop,
  };
};

/**
 * Touch Ripple Hook - Creates ripple effect on touch
 */
export const useTouchRipple = () => {
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);

  const addRipple = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ("touches" in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ("touches" in e ? e.touches[0].clientY : e.clientY) - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
    }, 600);
  }, []);

  return { ripples, addRipple };
};

/**
 * Pull to Refresh Hook - Implements pull-to-refresh functionality
 * @param onRefresh - Callback function when refresh is triggered
 * @param threshold - Pull distance threshold (default: 80px)
 */
export const usePullToRefresh = (
  onRefresh: () => Promise<void>,
  threshold = 80
) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [startY, setStartY] = useState(0);

  const onTouchStart = useCallback((e: TouchEvent) => {
    if (window.scrollY === 0) {
      setStartY(e.touches[0].clientY);
    }
  }, []);

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (startY === 0 || window.scrollY > 0) return;

      const currentY = e.touches[0].clientY;
      const distance = currentY - startY;

      if (distance > 0) {
        setPullDistance(Math.min(distance, threshold * 1.5));
      }
    },
    [startY, threshold]
  );

  const onTouchEnd = useCallback(async () => {
    if (pullDistance >= threshold && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } finally {
        setIsRefreshing(false);
        setPullDistance(0);
        setStartY(0);
      }
    } else {
      setPullDistance(0);
      setStartY(0);
    }
  }, [pullDistance, threshold, isRefreshing, onRefresh]);

  const progress = Math.min((pullDistance / threshold) * 100, 100);

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    pullDistance,
    isRefreshing,
    progress,
  };
};

/**
 * Haptic Feedback Hook - Provides haptic feedback on supported devices
 */
export const useHaptic = () => {
  const vibrate = useCallback((pattern: number | number[] = 10) => {
    if ("vibrate" in navigator) {
      navigator.vibrate(pattern);
    }
  }, []);

  const light = useCallback(() => vibrate(10), [vibrate]);
  const medium = useCallback(() => vibrate(20), [vibrate]);
  const heavy = useCallback(() => vibrate(30), [vibrate]);
  const success = useCallback(() => vibrate([10, 50, 10]), [vibrate]);
  const error = useCallback(() => vibrate([10, 100, 10, 100, 10]), [vibrate]);
  const warning = useCallback(() => vibrate([10, 50, 10, 50, 10]), [vibrate]);

  return {
    vibrate,
    light,
    medium,
    heavy,
    success,
    error,
    warning,
  };
};

interface MinimalTouch {
  clientX: number;
  clientY: number;
}

const getDistance = (touch1: MinimalTouch, touch2: MinimalTouch) => {
  const dx = touch1.clientX - touch2.clientX;
  const dy = touch1.clientY - touch2.clientY;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Pinch Zoom Hook - Detects pinch zoom gestures
 * @param onZoomIn - Callback for zoom in
 * @param onZoomOut - Callback for zoom out
 */
export const usePinchZoom = (
  onZoomIn?: (scale: number) => void,
  onZoomOut?: (scale: number) => void
) => {
  const [initialDistance, setInitialDistance] = useState(0);

  const onTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length === 2) {
      setInitialDistance(getDistance(e.touches[0], e.touches[1]));
    }
  }, []);

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (e.touches.length === 2 && initialDistance > 0) {
        const currentDistance = getDistance(e.touches[0], e.touches[1]);
        const scale = currentDistance / initialDistance;

        if (scale > 1.1 && onZoomIn) {
          onZoomIn(scale);
        } else if (scale < 0.9 && onZoomOut) {
          onZoomOut(scale);
        }
      }
    },
    [initialDistance, onZoomIn, onZoomOut]
  );

  const onTouchEnd = useCallback(() => {
    setInitialDistance(0);
  }, []);

  return { onTouchStart, onTouchMove, onTouchEnd };
};
