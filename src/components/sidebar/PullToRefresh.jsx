import React, { useRef, useState, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';

const THRESHOLD = 70;

export default function PullToRefresh({ onRefresh, children }) {
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef(null);
  const containerRef = useRef(null);

  const handleTouchStart = useCallback((e) => {
    const el = containerRef.current;
    if (el && el.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
    }
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (startY.current === null || refreshing) return;
    const delta = e.touches[0].clientY - startY.current;
    if (delta > 0) {
      e.preventDefault();
      setPullDistance(Math.min(delta * 0.5, THRESHOLD + 20));
    }
  }, [refreshing]);

  const handleTouchEnd = useCallback(async () => {
    if (pullDistance >= THRESHOLD && !refreshing) {
      setRefreshing(true);
      setPullDistance(THRESHOLD);
      await onRefresh();
      setRefreshing(false);
    }
    setPullDistance(0);
    startY.current = null;
  }, [pullDistance, refreshing, onRefresh]);

  const progress = Math.min(pullDistance / THRESHOLD, 1);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto relative"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ overscrollBehavior: 'none' }}
    >
      {/* Pull indicator */}
      <div
        className="ptr-indicator absolute top-0 left-0 right-0 flex items-center justify-center z-10"
        style={{ height: pullDistance > 0 || refreshing ? (refreshing ? THRESHOLD : pullDistance) : 0 }}
      >
        <RefreshCw
          className="text-primary transition-transform"
          style={{
            width: 20,
            height: 20,
            transform: `rotate(${refreshing ? 0 : progress * 360}deg)`,
            animation: refreshing ? 'spin 0.8s linear infinite' : 'none',
            opacity: progress,
          }}
        />
      </div>
      <div style={{ transform: `translateY(${refreshing ? THRESHOLD : pullDistance}px)`, transition: startY.current === null ? 'transform 0.3s ease' : 'none' }}>
        {children}
      </div>
    </div>
  );
}