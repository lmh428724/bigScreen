// ECharts 深蓝科技风主题配置
export const darkTheme = {
  color: ['#00d4ff', '#1890ff', '#00ff9d', '#ffd700', '#fa8c16', '#ff4d4f', '#722ed1'],
  backgroundColor: 'transparent',
  textStyle: {
    fontFamily: 'Microsoft YaHei, sans-serif',
    color: '#a0d2ff'
  },
  title: {
    textStyle: { color: '#e8f4ff', fontSize: 14 },
    subtextStyle: { color: '#a0d2ff' }
  },
  legend: {
    textStyle: { color: '#a0d2ff' },
    pageTextStyle: { color: '#a0d2ff' }
  },
  tooltip: {
    backgroundColor: 'rgba(3, 28, 66, 0.95)',
    borderColor: 'rgba(0, 212, 255, 0.5)',
    borderWidth: 1,
    textStyle: { color: '#e8f4ff' },
    axisPointer: {
      lineStyle: { color: 'rgba(0, 212, 255, 0.4)' },
      crossStyle: { color: 'rgba(0, 212, 255, 0.4)' }
    }
  },
  grid: {
    borderColor: 'rgba(12, 95, 212, 0.3)'
  },
  categoryAxis: {
    axisLine: { lineStyle: { color: 'rgba(12, 95, 212, 0.5)' } },
    axisTick: { lineStyle: { color: 'rgba(12, 95, 212, 0.5)' } },
    axisLabel: { color: '#a0d2ff', fontSize: 11 },
    splitLine: { lineStyle: { color: 'rgba(12, 95, 212, 0.15)', type: 'dashed' } }
  },
  valueAxis: {
    axisLine: { lineStyle: { color: 'rgba(12, 95, 212, 0.5)' } },
    axisTick: { lineStyle: { color: 'rgba(12, 95, 212, 0.5)' } },
    axisLabel: { color: '#a0d2ff', fontSize: 11 },
    splitLine: { lineStyle: { color: 'rgba(12, 95, 212, 0.15)', type: 'dashed' } }
  },
  line: {
    smooth: true,
    symbol: 'circle',
    symbolSize: 5,
    lineStyle: { width: 2 }
  },
  bar: {
    barMaxWidth: 40,
    itemStyle: { borderRadius: [2, 2, 0, 0] }
  },
  pie: {
    label: { color: '#a0d2ff' }
  }
}

export default darkTheme
