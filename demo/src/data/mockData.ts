// Mock data for SmartMealSafe Demo

export const stats = {
  todayMeals: 2847,
  aiViolations: 12,
  inventoryAlerts: 5,
  todayRevenue: 42850,
  satisfaction: 94.2,
};

export const violationTrend = [
  { day: '周一', 未戴口罩: 3, 未戴工帽: 2, 违规操作: 1, 吸烟: 0 },
  { day: '周二', 未戴口罩: 2, 未戴工帽: 1, 违规操作: 2, 吸烟: 1 },
  { day: '周三', 未戴口罩: 4, 未戴工帽: 3, 违规操作: 1, 吸烟: 0 },
  { day: '周四', 未戴口罩: 1, 未戴工帽: 2, 违规操作: 3, 吸烟: 0 },
  { day: '周五', 未戴口罩: 2, 未戴工帽: 1, 违规操作: 2, 吸烟: 1 },
  { day: '周六', 未戴口罩: 0, 未戴工帽: 1, 违规操作: 0, 吸烟: 0 },
  { day: '周日', 未戴口罩: 1, 未戴工帽: 0, 违规操作: 1, 吸烟: 0 },
];

export const aiEvents = [
  { id: 1, time: '11:32:15', camera: '后厨A区', type: '未戴口罩', level: 'warning', image: '👤', desc: '工作人员张三未佩戴口罩进入后厨操作区' },
  { id: 2, time: '11:28:40', camera: '后厨B区', type: '违规操作', level: 'danger', image: '⚠️', desc: '检测到徒手接触熟食行为' },
  { id: 3, time: '11:15:22', camera: '储物间', type: '未戴工帽', level: 'warning', image: '🧢', desc: '工作人员李四未佩戴工作帽' },
  { id: 4, time: '10:58:03', camera: '后厨A区', type: '未戴口罩', level: 'warning', image: '👤', desc: '工作人员王五未佩戴口罩进入操作间' },
  { id: 5, time: '10:42:18', camera: '后厨C区', type: '吸烟', level: 'danger', image: '🚭', desc: '检测到后厨区域吸烟行为' },
];

export const traceabilityData = [
  { id: 'TR20240601001', name: '猪肉（五花肉）', supplier: '双汇食品有限公司', batchNo: 'SH20240530-002', inStock: '2024-06-01', quantity: '50kg', status: '正常' },
  { id: 'TR20240601002', name: '鸡蛋', supplier: '正大食品有限公司', batchNo: 'ZD20240531-015', inStock: '2024-06-01', quantity: '200枚', status: '正常' },
  { id: 'TR20240531001', name: '白菜', supplier: '绿源蔬菜基地', batchNo: 'LY20240530-008', inStock: '2024-05-31', quantity: '30kg', status: '临期' },
  { id: 'TR20240531002', name: '食用油', supplier: '金龙鱼食品', batchNo: 'JLY20240520-003', inStock: '2024-05-31', quantity: '20L', status: '正常' },
];

export const safetyRecords = [
  { date: '2024-06-01', type: '食材溯源记录', content: '当日食材全部完成溯源登记', count: 12, status: '已完成' },
  { date: '2024-06-01', type: '后厨操作记录', content: '后厨操作全过程记录存档', count: 1, status: '已完成' },
  { date: '2024-06-01', type: '卫生检查记录', content: '后厨、就餐区卫生检查', count: 3, status: '已完成' },
  { date: '2024-06-01', type: '食材留样记录', content: '当日菜品留样登记', count: 8, status: '已完成' },
  { date: '2024-05-31', type: '消杀记录', content: '每周例行消杀工作', count: 1, status: '已完成' },
];

export const hygieneData = [
  { area: '后厨A区', score: 96, lastCheck: '2024-06-01 09:00', status: '优秀' },
  { area: '后厨B区', score: 88, lastCheck: '2024-06-01 09:30', status: '良好' },
  { area: '后厨C区', score: 92, lastCheck: '2024-06-01 10:00', status: '优秀' },
  { area: '就餐区一楼', score: 95, lastCheck: '2024-06-01 08:00', status: '优秀' },
  { area: '储物间', score: 85, lastCheck: '2024-06-01 08:30', status: '良好' },
  { area: '冷库', score: 78, lastCheck: '2024-06-01 09:00', status: '需改进' },
];

export const alerts = [
  { id: 1, type: '食材过期', content: '白菜批次 LY20240530-008 将于24小时后过期', level: 'danger', time: '2小时前' },
  { id: 2, type: '证件到期', content: '厨师长张三健康证将于7天后到期', level: 'warning', time: '3小时前' },
  { id: 3, type: '库存超标', content: '冷库肉类库存超出安全阈值15%', level: 'warning', time: '5小时前' },
  { id: 4, type: '卫生不达标', content: '冷库卫生评分低于80分，需立即整改', level: 'danger', time: '6小时前' },
];

export const dishes = [
  { id: 1, name: '红烧肉', category: '荤菜', price: 12, rating: 4.8, sales: 320, image: '🍖', onSale: true },
  { id: 2, name: '番茄炒蛋', category: '素菜', price: 6, rating: 4.5, sales: 280, image: '🍅', onSale: true },
  { id: 3, name: '清蒸鲈鱼', category: '海鲜', price: 15, rating: 4.9, sales: 180, image: '🐟', onSale: true },
  { id: 4, name: '宫保鸡丁', category: '荤菜', price: 10, rating: 4.6, sales: 250, image: '🍗', onSale: true },
  { id: 5, name: '蒜蓉西兰花', category: '素菜', price: 5, rating: 4.3, sales: 150, image: '🥦', onSale: false },
  { id: 6, name: '糖醋排骨', category: '荤菜', price: 14, rating: 4.7, sales: 200, image: '🦴', onSale: true },
];

export const inventory = [
  { id: 1, name: '猪肉（五花肉）', category: '肉类', stock: 45, unit: 'kg', threshold: 10, status: '正常' },
  { id: 2, name: '鸡蛋', category: '禽蛋', stock: 180, unit: '枚', threshold: 50, status: '正常' },
  { id: 3, name: '白菜', category: '蔬菜', stock: 5, unit: 'kg', threshold: 10, status: '不足' },
  { id: 4, name: '食用油', category: '调料', stock: 18, unit: 'L', threshold: 5, status: '正常' },
  { id: 5, name: '大米', category: '主食', stock: 200, unit: 'kg', threshold: 50, status: '正常' },
  { id: 6, name: '鸡胸肉', category: '肉类', stock: 3, unit: 'kg', threshold: 8, status: '不足' },
  { id: 7, name: '面粉', category: '主食', stock: 80, unit: 'kg', threshold: 20, status: '正常' },
];

export const employees = [
  { id: 1, name: '张三', role: '厨师长', attendance: 28, healthCert: '2025-03-15', status: '在岗' },
  { id: 2, name: '李四', role: '帮厨', attendance: 26, healthCert: '2024-06-10', status: '在岗' },
  { id: 3, name: '王五', role: '切配工', attendance: 27, healthCert: '2025-08-20', status: '在岗' },
  { id: 4, name: '赵六', role: '洗碗工', attendance: 25, healthCert: '2024-07-05', status: '请假' },
  { id: 5, name: '钱七', role: '采购员', attendance: 28, healthCert: '2025-01-10', status: '在岗' },
];

export const finances = {
  today: { income: 42850, expense: 18600, profit: 24250 },
  thisMonth: { income: 856200, expense: 392400, profit: 463800 },
  transactions: [
    { id: 1, time: '2024-06-01 12:30', type: '收入', category: '餐费', amount: 1250, method: '微信支付' },
    { id: 2, time: '2024-06-01 11:45', type: '收入', category: '餐费', amount: 860, method: '校园卡' },
    { id: 3, time: '2024-06-01 10:00', type: '支出', category: '食材采购', amount: 5200, method: '对公转账' },
    { id: 4, time: '2024-06-01 09:30', type: '收入', category: '预订收入', amount: 3200, method: '支付宝' },
    { id: 5, time: '2024-05-31 16:00', type: '支出', category: '设备维修', amount: 1800, method: '对公转账' },
  ],
};

export const announcements = [
  { id: 1, title: '关于食堂夏季菜品调整的通知', date: '2024-06-01', category: '通知', views: 356 },
  { id: 2, title: '食品安全小贴士：夏季食材储存指南', date: '2024-05-30', category: '科普', views: 412 },
  { id: 3, title: '本周三食堂临时停水通知', date: '2024-05-29', category: '通知', views: 890 },
  { id: 4, title: '端午节特色菜品预告', date: '2024-05-28', category: '活动', views: 1200 },
];

export const bookings = [
  { id: 1, name: '红烧肉套餐', price: 15, booked: 156, max: 200, time: '11:30-12:00' },
  { id: 2, name: '清蒸鲈鱼套餐', price: 18, booked: 89, max: 120, time: '11:30-12:00' },
  { id: 3, name: '素食健康套餐', price: 12, booked: 45, max: 100, time: '12:00-12:30' },
  { id: 4, name: '宫保鸡丁套餐', price: 14, booked: 134, max: 180, time: '12:00-12:30' },
];

export const consumptionRecords = [
  { id: 1, time: '2024-06-01 12:15', item: '红烧肉套餐', amount: 15, method: '校园卡', status: '已结算' },
  { id: 2, time: '2024-06-01 12:10', item: '自选菜品', amount: 22, method: '微信支付', status: '已结算' },
  { id: 3, time: '2024-06-01 11:55', item: '素食套餐', amount: 12, method: '支付宝', status: '已结算' },
  { id: 4, time: '2024-06-01 11:40', item: '宫保鸡丁套餐', amount: 14, method: '校园卡', status: '已结算' },
];

export const feedbacks = [
  { id: 1, user: '王同学', content: '今天的红烧肉特别好吃，希望保持！', time: '2024-06-01 12:30', status: '已回复', reply: '感谢您的反馈！我们会继续努力！' },
  { id: 2, user: '李老师', content: '建议增加一些低油低盐的菜品选择', time: '2024-06-01 12:15', status: '处理中', reply: '' },
  { id: 3, user: '张同学', content: '中午排队时间太长了，能否优化一下取餐流程', time: '2024-06-01 11:50', status: '待处理', reply: '' },
  { id: 4, user: '刘老师', content: '素食窗口的菜品很新鲜，好评', time: '2024-05-31 12:20', status: '已回复', reply: '谢谢老师认可！' },
];

export const permissionRoles = [
  { id: 1, role: '超级管理员', users: 2, permissions: ['全部权限'], desc: '系统最高权限，管理所有模块' },
  { id: 2, role: '食堂经理', users: 3, permissions: ['运营管理', '财务查看', '人员管理'], desc: '管理食堂日常运营' },
  { id: 3, role: '食品安全员', users: 4, permissions: ['安全监管', '台账管理', '预警处理'], desc: '负责食品安全监管工作' },
  { id: 4, role: '厨师', users: 8, permissions: ['菜品管理', '库存查看'], desc: '管理菜品和查看库存' },
  { id: 5, role: '师生', users: '全体', permissions: ['菜品浏览', '在线预订', '意见反馈'], desc: '师生端基础功能' },
];
