import React, { useEffect, useRef } from 'react';

interface PerformanceMonitorProps {
  enabled?: boolean;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ enabled = false }) => {
  const renderTimeRef = useRef<number>(0);
  const mountTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!enabled) return;

    // 记录组件挂载时间
    mountTimeRef.current = performance.now();

    // 监听页面加载完成事件
    const handleLoad = () => {
      const loadTime = performance.now() - performance.timing.navigationStart;
      console.log(`页面加载时间: ${loadTime.toFixed(2)}ms`);
    };

    window.addEventListener('load', handleLoad);

    // 监听性能指标
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'navigation') {
          console.log(`导航时间: ${entry.duration.toFixed(2)}ms`);
        } else if (entry.entryType === 'paint') {
          console.log(`${entry.name}: ${entry.startTime.toFixed(2)}ms`);
        }
      });
    });

    observer.observe({ entryTypes: ['navigation', 'paint', 'resource'] });

    return () => {
      window.removeEventListener('load', handleLoad);
      observer.disconnect();
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    // 记录组件渲染时间
    const renderTime = performance.now();
    if (renderTimeRef.current > 0) {
      const renderDuration = renderTime - renderTimeRef.current;
      console.log(`组件渲染时间: ${renderDuration.toFixed(2)}ms`);
    }
    renderTimeRef.current = renderTime;
  });

  if (!enabled) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded-md text-xs z-50">
      <div>性能监控已启用</div>
      <div>挂载时间: {mountTimeRef.current > 0 ? `${(mountTimeRef.current - performance.timing.navigationStart).toFixed(2)}ms` : '计算中'}</div>
    </div>
  );
};

export default PerformanceMonitor;