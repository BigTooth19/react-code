import { EChartProps } from "@/types/common";
import * as echarts from "echarts";
import { EChartsType } from "echarts";
import { debounce } from "lodash";
import { useEffect, useRef, useState } from "react";

function EChart({
  options,
  data,
  style = {},
  className = "",
  loading = false,
  onEvents = {},
}: EChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chart, setChart] = useState<EChartsType | null>(null);

  // 初始化图表
  useEffect(() => {
    if (!chart) {
      const newChart = echarts.init(chartRef.current);
      setChart(newChart);
    }
  }, [chart]);

  // 处理配置项更新
  useEffect(() => {
    if (chart) {
      chart.setOption(options, true);
    }
  }, [chart, options]);

  // 处理数据更新
  useEffect(() => {
    if (chart && data) {
      chart.setOption({
        series: data,
      });
    }
  }, [chart, data]);

  // 处理加载状态
  useEffect(() => {
    if (chart) {
      loading ? chart.showLoading() : chart.hideLoading();
    }
  }, [chart, loading]);

  // 处理事件
  useEffect(() => {
    if (chart) {
      Object.entries(onEvents).forEach(([eventName, handler]) => {
        chart.on(eventName, handler);
      });
    }
    return () => {
      if (chart) {
        Object.keys(onEvents).forEach((eventName) => {
          chart.off(eventName);
        });
      }
    };
  }, [chart, onEvents]);

  // 响应式处理
  useEffect(() => {
    const handleResize = debounce(() => {
      chart?.resize();
    }, 100);

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      chart?.dispose();
    };
  }, [chart]);

  return (
    <div
      ref={chartRef}
      className={className}
      style={{
        width: "100%",
        height: "400px",
        ...style,
      }}
    />
  );
}

export default EChart;
