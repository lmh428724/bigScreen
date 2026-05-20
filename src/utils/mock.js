// 所有Mock数据

// ============ 数据总览 ============
export const dashboardStats = [
  { label: "在管小区", value: 28, unit: "个", icon: "Building", color: "#00d4ff" },
  { label: "注册业主", value: 12486, unit: "户", icon: "User", color: "#1890ff" },
  { label: "在管面积", value: 386, unit: "万㎡", icon: "Location", color: "#00ff9d" },
  { label: "服务人员", value: 1024, unit: "人", icon: "Service", color: "#ffd700" }
]

export const topMetrics = [
  { label: "小区数量", value: 28, unit: "个" },
  { label: "停车位", value: 8640, unit: "个" },
  { label: "摄像头", value: 1248, unit: "个" },
  { label: "月耗电量", value: 286400, unit: "度" }
]

export const workOrders = {
  stats: [
    { label: "待处理", value: 47, color: "#ff4d4f" },
    { label: "处理中", value: 126, color: "#fa8c16" },
    { label: "已完成", value: 389, color: "#00ff9d" },
    { label: "超时", value: 8, color: "#722ed1" }
  ],
  list: [
    { id: "WO2024001", title: "3号楼电梯故障", community: "翠湖花园", type: "电梯维修", status: "处理中", time: "10分钟前" },
    { id: "WO2024002", title: "公共照明损坏", community: "阳光城", type: "照明维修", status: "待处理", time: "25分钟前" },
    { id: "WO2024003", title: "地下车库渗水", community: "碧桂园", type: "防水处理", status: "处理中", time: "1小时前" },
    { id: "WO2024004", title: "消防通道堵塞", community: "万科城", type: "安全隐患", status: "待处理", time: "1.5小时前" },
    { id: "WO2024005", title: "绿化喷灌损坏", community: "恒大名都", type: "绿化维护", status: "已完成", time: "2小时前" },
    { id: "WO2024006", title: "监控设备故障", community: "中海御景", type: "安防维护", status: "待处理", time: "3小时前" },
    { id: "WO2024007", title: "门禁系统异常", community: "保利天汇", type: "门禁维修", status: "处理中", time: "4小时前" },
    { id: "WO2024008", title: "垃圾站清洁", community: "华润悦府", type: "清洁服务", status: "已完成", time: "5小时前" }
  ]
}

export const paymentRates = [
  { name: "翠湖花园", rate: 96.8 },
  { name: "阳光城", rate: 93.2 },
  { name: "碧桂园", rate: 91.5 },
  { name: "万科城", rate: 88.7 },
  { name: "恒大名都", rate: 85.3 },
  { name: "中海御景", rate: 82.1 }
]

export const alarmList = [
  { id: 1, content: "3号楼电梯超载报警", level: "high", time: "09:12:35", community: "翠湖花园" },
  { id: 2, content: "地下车库烟雾探测器触发", level: "high", time: "09:08:21", community: "阳光城" },
  { id: 3, content: "配电房温度异常", level: "medium", time: "09:05:44", community: "碧桂园" },
  { id: 4, content: "单元门禁系统掉线", level: "medium", time: "08:58:16", community: "万科城" },
  { id: 5, content: "路灯持续不亮", level: "low", time: "08:52:33", community: "恒大名都" },
  { id: 6, content: "业主投诉噪音扰民", level: "low", time: "08:47:08", community: "中海御景" },
  { id: 7, content: "监控摄像头离线", level: "medium", time: "08:41:55", community: "保利天汇" },
  { id: 8, content: "水泵压力不足", level: "medium", time: "08:35:12", community: "华润悦府" }
]

export const orderTrendData = {
  xData: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  newOrders: [82, 65, 94, 78, 86, 102, 95, 88, 76, 91, 85, 98],
  completed: [74, 58, 87, 71, 79, 95, 89, 82, 70, 84, 78, 91],
  timeout: [4, 3, 6, 4, 5, 7, 5, 4, 3, 5, 4, 6]
}

export const energyData = {
  xData: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  electricity: [24800, 22100, 26500, 28300, 31200, 38600, 42100, 39800, 35600, 30200, 27800, 29400],
  water: [1850, 1720, 1940, 2080, 2350, 2890, 3120, 2980, 2640, 2210, 1980, 2090]
}

export const satisfyData = [
  { value: 62, name: "非常满意", itemStyle: { color: "#00ff9d" } },
  { value: 26, name: "满意", itemStyle: { color: "#00d4ff" } },
  { value: 8, name: "一般", itemStyle: { color: "#ffd700" } },
  { value: 4, name: "不满意", itemStyle: { color: "#ff4d4f" } }
]

export const financeCards = [
  { label: "物业费", value: 486.2, unit: "万元", trend: 5.8, color: "#00d4ff" },
  { label: "停车费", value: 128.6, unit: "万元", trend: 3.2, color: "#1890ff" },
  { label: "维修费", value: 52.4, unit: "万元", trend: -2.1, color: "#ffd700" },
  { label: "其他收入", value: 38.8, unit: "万元", trend: 8.5, color: "#00ff9d" }
]

export const collectionRateData = {
  yData: ["翠湖花园", "阳光城", "碧桂园", "万科城", "恒大名都", "中海御景", "保利天汇", "华润悦府"],
  values: [96.8, 93.2, 91.5, 88.7, 85.3, 82.1, 79.6, 76.4]
}

export const securityCameras = [
  { id: 1, name: "大门入口", status: "在线", snapshot: null },
  { id: 2, name: "地下车库", status: "在线", snapshot: null },
  { id: 3, name: "楼道监控", status: "告警", snapshot: null },
  { id: 4, name: "周界围栏", status: "在线", snapshot: null }
]

export const staffPerformance = [
  { name: "张建国", role: "物业主管", score: 98, orders: 245, rate: "99.2%" },
  { name: "李秀英", role: "维修工程师", score: 95, orders: 312, rate: "98.7%" },
  { name: "王明辉", role: "安保队长", score: 92, orders: 186, rate: "97.8%" },
  { name: "刘芳", role: "客服专员", score: 90, orders: 428, rate: "96.5%" },
  { name: "陈伟", role: "环境主管", score: 88, orders: 156, rate: "95.8%" }
]

export const deviceRadarData = {
  indicators: [
    { name: "电梯", max: 100 },
    { name: "消防", max: 100 },
    { name: "安防", max: 100 },
    { name: "给排水", max: 100 },
    { name: "配电", max: 100 },
    { name: "门禁", max: 100 }
  ],
  values: [88, 92, 85, 90, 94, 87]
}

// ============ 小区管理 ============
export const communityList = [
  { id: 1, name: "翠湖花园", units: 2400, area: 28.6, payRate: 96.8, buildings: 12, residents: 1950, parkingTotal: 2200, parkingUsed: 1890 },
  { id: 2, name: "阳光城", units: 1860, area: 22.4, payRate: 93.2, buildings: 8, residents: 1520, parkingTotal: 1600, parkingUsed: 1380 },
  { id: 3, name: "碧桂园", units: 3200, area: 45.8, payRate: 91.5, buildings: 18, residents: 2680, parkingTotal: 3200, parkingUsed: 2950 },
  { id: 4, name: "万科城", units: 2100, area: 32.5, payRate: 88.7, buildings: 14, residents: 1820, parkingTotal: 2000, parkingUsed: 1750 },
  { id: 5, name: "恒大名都", units: 1680, area: 19.2, payRate: 85.3, buildings: 10, residents: 1380, parkingTotal: 1500, parkingUsed: 1260 },
  { id: 6, name: "中海御景", units: 1200, area: 16.8, payRate: 82.1, buildings: 6, residents: 980, parkingTotal: 1100, parkingUsed: 920 },
  { id: 7, name: "保利天汇", units: 980, area: 14.2, payRate: 79.6, buildings: 5, residents: 820, parkingTotal: 900, parkingUsed: 740 },
  { id: 8, name: "华润悦府", units: 1560, area: 24.6, payRate: 76.4, buildings: 9, residents: 1280, parkingTotal: 1400, parkingUsed: 1120 },
  { id: 9, name: "金地格林", units: 2080, area: 28.9, payRate: 88.3, buildings: 11, residents: 1760, parkingTotal: 2000, parkingUsed: 1740 },
  { id: 10, name: "龙湖天璞", units: 1420, area: 20.1, payRate: 91.0, buildings: 7, residents: 1180, parkingTotal: 1300, parkingUsed: 1120 }
]

export const houseTypeData = [
  { value: 28, name: "一居室", itemStyle: { color: "#00d4ff" } },
  { value: 42, name: "两居室", itemStyle: { color: "#1890ff" } },
  { value: 22, name: "三居室", itemStyle: { color: "#00ff9d" } },
  { value: 6, name: "四居室+", itemStyle: { color: "#ffd700" } },
  { value: 2, name: "复式/跃层", itemStyle: { color: "#fa8c16" } }
]

export const communityOrderTrend = {
  xData: ["1月", "2月", "3月", "4月", "5月", "6月"],
  newOrders: [42, 38, 51, 44, 58, 63],
  completed: [38, 35, 47, 41, 54, 59],
  timeout: [2, 1, 3, 2, 3, 4]
}

export const maintenanceRecords = [
  { type: "绿化修剪", date: "2024-01-15", area: "A区花圃", status: "已完成", worker: "赵园林" },
  { type: "喷灌系统维修", date: "2024-01-18", area: "B区草坪", status: "进行中", worker: "李维修" },
  { type: "公共设施涂装", date: "2024-01-20", area: "中心广场", status: "已完成", worker: "王油漆" },
  { type: "健身器材检修", date: "2024-01-22", area: "东区运动场", status: "待开始", worker: "陈体育" },
  { type: "路灯更换", date: "2024-01-24", area: "主干道", status: "已完成", worker: "张电工" },
  { type: "垃圾站改造", date: "2024-01-26", area: "南门垃圾站", status: "进行中", worker: "刘环卫" },
  { type: "监控支架维修", date: "2024-01-28", area: "北侧围墙", status: "已完成", worker: "孙安防" },
  { type: "喷泉水泵检修", date: "2024-02-01", area: "中心喷泉", status: "已完成", worker: "吴水务" }
]

export const complaintData = {
  yData: ["噪音扰民", "卫生问题", "停车纠纷", "绿化损坏", "设施损坏", "安全隐患"],
  handled: [45, 38, 62, 28, 35, 18],
  pending: [5, 3, 8, 2, 4, 2]
}

// ============ 设备运维 ============
export const deviceCategories = [
  { name: "电梯设备", total: 186, online: 182, offline: 3, alarm: 1, health: 97.8, icon: "OfficeBuilding", color: "#00d4ff" },
  { name: "消防系统", total: 124, online: 122, offline: 1, alarm: 1, health: 98.4, icon: "Warning", color: "#fa8c16" },
  { name: "给排水", total: 96, online: 93, offline: 2, alarm: 1, health: 96.9, icon: "Drizzling", color: "#1890ff" },
  { name: "配电系统", total: 64, online: 63, offline: 1, alarm: 0, health: 98.4, icon: "Lightning", color: "#ffd700" },
  { name: "安防系统", total: 1248, online: 1231, offline: 12, alarm: 5, health: 98.6, icon: "VideoCamera", color: "#00ff9d" },
  { name: "门禁系统", total: 342, online: 336, offline: 4, alarm: 2, health: 98.2, icon: "Key", color: "#722ed1" }
]

export const faultDevices = [
  { name: "3号楼2号电梯", location: "翠湖花园3号楼", type: "电梯停运", level: "高", status: "维修中" },
  { name: "地下车库烟感1", location: "阳光城B2层", type: "传感器故障", level: "高", status: "待处理" },
  { name: "消防泵主机", location: "碧桂园消防控制室", type: "压力不足", level: "中", status: "检修中" },
  { name: "监控摄像头087", location: "万科城北侧", type: "图像模糊", level: "低", status: "待维修" },
  { name: "配电箱C区主路", location: "恒大名都C区", type: "开关老化", level: "中", status: "已处理" },
  { name: "门禁读卡器B06", location: "中海御景B楼入口", type: "读卡失灵", level: "低", status: "维修中" }
]

export const maintenanceCountData = {
  xData: ["1月", "2月", "3月", "4月", "5月", "6月"],
  legends: ["电梯", "消防", "给排水", "配电", "安防", "门禁"],
  series: [
    { name: "电梯", data: [12, 8, 15, 11, 9, 14] },
    { name: "消防", data: [5, 4, 7, 6, 5, 8] },
    { name: "给排水", data: [8, 6, 10, 9, 7, 11] },
    { name: "配电", data: [3, 2, 4, 3, 2, 5] },
    { name: "安防", data: [15, 12, 18, 14, 11, 17] },
    { name: "门禁", data: [6, 5, 8, 7, 6, 9] }
  ]
}

export const maintenancePlanData = {
  yData: ["电梯年检", "消防演练", "配电维保", "给排水清洗", "安防升级", "门禁维护"],
  start: [0, 1, 2, 1, 3, 4],
  duration: [3, 1, 2, 2, 4, 2],
  colors: ["#00d4ff", "#fa8c16", "#ffd700", "#1890ff", "#00ff9d", "#722ed1"]
}

export const cameraMatrix = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  name: `摄像头${String(i + 1).padStart(3, "0")}`,
  status: i % 13 === 0 ? "alarm" : i % 7 === 0 ? "offline" : "online"
}))

// ============ 财务中心 ============
export const financeOverview = {
  today: { income: 28.6, label: "今日收入", unit: "万元" },
  month: { income: 521.4, label: "本月收入", unit: "万元" },
  year: { income: 6253.8, label: "本年收入", unit: "万元" }
}

export const revenueTrendData = {
  xData: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  property: [458000, 432000, 486000, 512000, 498000, 524000, 538000, 551000, 518000, 492000, 478000, 521000],
  parking: [126000, 118000, 135000, 142000, 138000, 151000, 158000, 162000, 147000, 133000, 128000, 144000],
  other: [38000, 32000, 42000, 45000, 41000, 48000, 52000, 55000, 47000, 39000, 36000, 41000]
}

export const arrearsData = {
  yData: ["华润悦府", "保利天汇", "中海御景", "恒大名都", "万科城", "碧桂园", "阳光城", "翠湖花园"],
  values: [158000, 126000, 108000, 94000, 76000, 58000, 42000, 28000]
}

export const expenseData = [
  { value: 186, name: "人工成本", itemStyle: { color: "#1890ff" } },
  { value: 94, name: "设备维修", itemStyle: { color: "#00d4ff" } },
  { value: 68, name: "清洁绿化", itemStyle: { color: "#00ff9d" } },
  { value: 45, name: "安全保卫", itemStyle: { color: "#ffd700" } },
  { value: 32, name: "行政管理", itemStyle: { color: "#fa8c16" } },
  { value: 28, name: "其他支出", itemStyle: { color: "#722ed1" } }
]

export const salaryData = [
  { name: "张建国", role: "物业主管", base: 8000, bonus: 2400, total: 10400 },
  { name: "李秀英", role: "工程师", base: 7500, bonus: 1800, total: 9300 },
  { name: "王明辉", role: "安保队长", base: 7000, bonus: 1500, total: 8500 },
  { name: "刘芳", role: "客服专员", base: 5500, bonus: 1200, total: 6700 },
  { name: "陈伟", role: "环境主管", base: 6000, bonus: 1100, total: 7100 },
  { name: "孙建", role: "维修工", base: 5000, bonus: 800, total: 5800 }
]

export const quarterData = {
  xData: ["Q1", "Q2", "Q3", "Q4"],
  income: [1376000, 1530000, 1606000, 1491000],
  expense: [890000, 960000, 1020000, 950000]
}

// ============ 楼宇地图 ============
export const buildingMapData = [
  { id: 1, name: "翠湖花园", x: 320, y: 200, status: "normal", units: 2400 },
  { id: 2, name: "阳光城", x: 580, y: 160, status: "normal", units: 1860 },
  { id: 3, name: "碧桂园", x: 820, y: 220, status: "alarm", units: 3200 },
  { id: 4, name: "万科城", x: 460, y: 380, status: "normal", units: 2100 },
  { id: 5, name: "恒大名都", x: 700, y: 340, status: "normal", units: 1680 },
  { id: 6, name: "中海御景", x: 200, y: 430, status: "warning", units: 1200 },
  { id: 7, name: "保利天汇", x: 950, y: 300, status: "normal", units: 980 },
  { id: 8, name: "华润悦府", x: 350, y: 540, status: "normal", units: 1560 },
  { id: 9, name: "金地格林", x: 640, y: 500, status: "normal", units: 2080 },
  { id: 10, name: "龙湖天璞", x: 870, y: 450, status: "warning", units: 1420 }
]
