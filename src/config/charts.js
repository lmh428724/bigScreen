import { COLORS } from "./index.js"

// 工单趋势折线图
export const getOrderTrendOption = (data) => ({
  tooltip: { trigger: "axis" },
  legend: { data: ["新增工单", "已完成", "超时工单"], top: 0, right: 0 },
  grid: { left: "8%", right: "5%", bottom: "15%", top: "30px", containLabel: false },
  xAxis: {
    type: "category",
    data: data.xData || [],
    axisLine: { lineStyle: { color: "rgba(12,95,212,0.5)" } },
    axisLabel: { color: "#a0d2ff", fontSize: 10 }
  },
  yAxis: {
    type: "value",
    axisLine: { show: false },
    axisLabel: { color: "#a0d2ff", fontSize: 10 },
    splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)", type: "dashed" } }
  },
  series: [
    {
      name: "新增工单",
      type: "line",
      smooth: true,
      data: data.newOrders || [],
      lineStyle: { color: COLORS.cyan, width: 2 },
      itemStyle: { color: COLORS.cyan },
      areaStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: "rgba(0,212,255,0.3)" }, { offset: 1, color: "rgba(0,212,255,0)" }] } }
    },
    {
      name: "已完成",
      type: "line",
      smooth: true,
      data: data.completed || [],
      lineStyle: { color: COLORS.green, width: 2 },
      itemStyle: { color: COLORS.green },
      areaStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: "rgba(0,255,157,0.2)" }, { offset: 1, color: "rgba(0,255,157,0)" }] } }
    },
    {
      name: "超时工单",
      type: "line",
      smooth: true,
      data: data.timeout || [],
      lineStyle: { color: COLORS.red, width: 2 },
      itemStyle: { color: COLORS.red }
    }
  ]
})

// 能耗对比柱状图
export const getEnergyOption = (data) => ({
  tooltip: { trigger: "axis" },
  legend: { data: ["用电量", "用水量"], top: 0, right: 0 },
  grid: { left: "8%", right: "5%", bottom: "15%", top: "30px", containLabel: false },
  xAxis: {
    type: "category",
    data: data.xData || [],
    axisLabel: { color: "#a0d2ff", fontSize: 10 }
  },
  yAxis: {
    type: "value",
    axisLabel: { color: "#a0d2ff", fontSize: 10 },
    splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)", type: "dashed" } }
  },
  series: [
    {
      name: "用电量",
      type: "bar",
      data: data.electricity || [],
      barWidth: "35%",
      itemStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: COLORS.cyan }, { offset: 1, color: "rgba(0,212,255,0.2)" }] }, borderRadius: [2, 2, 0, 0] }
    },
    {
      name: "用水量",
      type: "bar",
      data: data.water || [],
      barWidth: "35%",
      itemStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: COLORS.blue }, { offset: 1, color: "rgba(24,144,255,0.2)" }] }, borderRadius: [2, 2, 0, 0] }
    }
  ]
})

// 满意度饼图
export const getSatisfyOption = (data) => ({
  tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
  legend: { orient: "vertical", right: 10, top: "center", textStyle: { color: "#a0d2ff", fontSize: 11 } },
  series: [{
    type: "pie",
    radius: ["50%", "75%"],
    center: ["38%", "55%"],
    data: data || [],
    label: { show: false },
    emphasis: { label: { show: true, color: "#e8f4ff", fontSize: 12 }, itemStyle: { shadowBlur: 10, shadowColor: "rgba(0,212,255,0.5)" } }
  }]
})

// 月度收费完成率横向条形图
export const getCollectionRateOption = (data) => ({
  tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
  grid: { left: "30%", right: "10%", top: "5%", bottom: "10%" },
  xAxis: { type: "value", max: 100, axisLabel: { color: "#a0d2ff", fontSize: 10, formatter: "{value}%" }, splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)" } } },
  yAxis: { type: "category", data: data.yData || [], axisLabel: { color: "#a0d2ff", fontSize: 11 } },
  series: [{
    type: "bar",
    data: data.values || [],
    barWidth: "60%",
    itemStyle: {
      color: (params) => {
        const v = params.value
        if (v >= 90) return COLORS.green
        if (v >= 70) return COLORS.cyan
        if (v >= 50) return COLORS.gold
        return COLORS.red
      },
      borderRadius: [0, 2, 2, 0]
    },
    label: { show: true, position: "right", color: "#a0d2ff", fontSize: 11, formatter: "{c}%" }
  }]
})

// 设备健康度雷达图
export const getRadarOption = (data) => ({
  tooltip: { trigger: "item" },
  radar: {
    indicator: data.indicators || [],
    center: ["50%", "55%"],
    radius: "65%",
    axisName: { color: "#a0d2ff", fontSize: 11 },
    splitLine: { lineStyle: { color: "rgba(12,95,212,0.3)" } },
    splitArea: { areaStyle: { color: ["rgba(0,212,255,0.02)", "rgba(0,212,255,0.05)"] } },
    axisLine: { lineStyle: { color: "rgba(12,95,212,0.4)" } }
  },
  series: [{
    type: "radar",
    data: [{
      value: data.values || [],
      name: "健康指数",
      areaStyle: { color: "rgba(0,212,255,0.15)" },
      lineStyle: { color: COLORS.cyan, width: 2 },
      itemStyle: { color: COLORS.cyan }
    }]
  }]
})

// 月度维修次数柱状图
export const getMaintenanceOption = (data) => ({
  tooltip: { trigger: "axis" },
  legend: { data: data.legends || [], top: 0, right: 0, textStyle: { color: "#a0d2ff", fontSize: 11 } },
  grid: { left: "5%", right: "5%", bottom: "15%", top: "30px", containLabel: true },
  xAxis: { type: "category", data: data.xData || [], axisLabel: { color: "#a0d2ff", fontSize: 10 } },
  yAxis: { type: "value", axisLabel: { color: "#a0d2ff", fontSize: 10 }, splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)" } } },
  series: (data.series || []).map((s, i) => ({
    name: s.name,
    type: "bar",
    barWidth: "12%",
    data: s.data,
    itemStyle: { color: [COLORS.cyan, COLORS.blue, COLORS.green, COLORS.gold, COLORS.orange, COLORS.red][i], borderRadius: [2, 2, 0, 0] }
  }))
})

// 月度收入折线图
export const getRevenueLineOption = (data) => ({
  tooltip: { trigger: "axis" },
  legend: { data: ["物业费", "停车费", "其他"], top: 0, right: 0 },
  grid: { left: "8%", right: "5%", bottom: "15%", top: "35px", containLabel: false },
  xAxis: { type: "category", data: data.xData || [], axisLabel: { color: "#a0d2ff", fontSize: 10 } },
  yAxis: { type: "value", axisLabel: { color: "#a0d2ff", fontSize: 10, formatter: (v) => (v / 10000).toFixed(0) + "万" }, splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)" } } },
  series: [
    { name: "物业费", type: "line", smooth: true, data: data.property || [], lineStyle: { color: COLORS.cyan, width: 2 }, itemStyle: { color: COLORS.cyan }, areaStyle: { color: "rgba(0,212,255,0.1)" } },
    { name: "停车费", type: "line", smooth: true, data: data.parking || [], lineStyle: { color: COLORS.blue, width: 2 }, itemStyle: { color: COLORS.blue }, areaStyle: { color: "rgba(24,144,255,0.1)" } },
    { name: "其他", type: "line", smooth: true, data: data.other || [], lineStyle: { color: COLORS.green, width: 2 }, itemStyle: { color: COLORS.green }, areaStyle: { color: "rgba(0,255,157,0.1)" } }
  ]
})

// 欠费情况横向条形图
export const getArrearsOption = (data) => ({
  tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, formatter: (p) => `${p[0].name}: ${(p[0].value / 10000).toFixed(1)}万元` },
  grid: { left: "25%", right: "10%", top: "5%", bottom: "10%" },
  xAxis: { type: "value", axisLabel: { color: "#a0d2ff", fontSize: 10, formatter: (v) => (v / 10000).toFixed(0) + "万" }, splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)" } } },
  yAxis: { type: "category", data: data.yData || [], axisLabel: { color: "#a0d2ff", fontSize: 11 } },
  series: [{ type: "bar", data: data.values || [], barWidth: "55%", itemStyle: { color: { type: "linear", x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: "rgba(255,77,79,0.3)" }, { offset: 1, color: COLORS.red }] }, borderRadius: [0, 2, 2, 0] }, label: { show: true, position: "right", color: "#a0d2ff", fontSize: 11, formatter: (p) => (p.value / 10000).toFixed(1) + "万" } }]
})

// 支出分类饼图
export const getExpenseOption = (data) => ({
  tooltip: { trigger: "item", formatter: "{b}: {c}万 ({d}%)" },
  legend: { orient: "vertical", right: 0, top: "center", textStyle: { color: "#a0d2ff", fontSize: 11 } },
  series: [{
    type: "pie",
    radius: ["45%", "70%"],
    center: ["40%", "55%"],
    data: data || [],
    label: { show: false },
    emphasis: { itemStyle: { shadowBlur: 10, shadowColor: "rgba(0,212,255,0.5)" } }
  }]
})

// 季度收支对比双柱图
export const getQuarterOption = (data) => ({
  tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
  legend: { data: ["收入", "支出"], top: 0, right: 0 },
  grid: { left: "8%", right: "5%", bottom: "15%", top: "35px", containLabel: false },
  xAxis: { type: "category", data: data.xData || [], axisLabel: { color: "#a0d2ff", fontSize: 11 } },
  yAxis: { type: "value", axisLabel: { color: "#a0d2ff", fontSize: 10, formatter: (v) => (v / 10000).toFixed(0) + "万" }, splitLine: { lineStyle: { color: "rgba(12,95,212,0.15)" } } },
  series: [
    { name: "收入", type: "bar", data: data.income || [], barWidth: "30%", itemStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: COLORS.cyan }, { offset: 1, color: "rgba(0,212,255,0.2)" }] }, borderRadius: [2, 2, 0, 0] } },
    { name: "支出", type: "bar", data: data.expense || [], barWidth: "30%", itemStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: COLORS.orange }, { offset: 1, color: "rgba(250,140,22,0.2)" }] }, borderRadius: [2, 2, 0, 0] } }
  ]
})
