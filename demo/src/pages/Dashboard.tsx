import {
  AlertTriangle, ShoppingCart, DollarSign,
  Cpu, Eye, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { stats, violationTrend, aiEvents, alerts, traceabilityData } from '../data/mockData';

const statCards = [
  { label: '今日就餐人数', value: stats.todayMeals.toLocaleString(), icon: Users2, change: '+12.5%', up: true, color: 'primary' },
  { label: 'AI违规告警', value: stats.aiViolations.toString(), icon: AlertTriangle, change: '-23.1%', up: false, color: 'destructive' },
  { label: '库存预警', value: stats.inventoryAlerts.toString(), icon: ShoppingCart, change: '-2项', up: false, color: 'warning' },
  { label: '今日营收 (元)', value: `¥${stats.todayRevenue.toLocaleString()}`, icon: DollarSign, change: '+8.3%', up: true, color: 'success' },
];

import { Users as Users2 } from 'lucide-react';

const levelColors: Record<string, string> = {
  warning: 'bg-warning/10 text-warning border-warning/20',
  danger: 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">仪表盘</h2>
        <p className="text-sm text-muted-foreground mt-1">校园智慧食堂系统运行概览</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, change, up, color }) => (
          <div key={label} className="glass-card p-5 glass-hover cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-medium">{label}</p>
                <p className="text-2xl font-bold text-foreground">{value}</p>
                <div className={`flex items-center gap-1 text-xs font-medium ${up ? 'text-success' : color === 'destructive' ? 'text-destructive' : 'text-warning'}`}>
                  {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {change}
                  <span className="text-muted-foreground font-normal">vs 昨日</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl bg-${color}/10`}>
                <Icon size={22} className={`text-${color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Live Feed - 2 cols */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10">
              <Cpu size={14} className="text-primary" />
              <span className="text-xs font-semibold text-primary">AI 实时抓拍</span>
            </div>
            <span className="text-xs text-muted-foreground">最近违规事件</span>
          </div>
          <div className="space-y-2 max-h-[320px] overflow-y-auto">
            {aiEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/60 hover:bg-gray-100/60 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-lg flex-shrink-0">
                  {event.image}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${levelColors[event.level]}`}>
                      {event.type}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{event.time}</span>
                    <span className="text-[11px] text-muted-foreground">· {event.camera}</span>
                  </div>
                  <p className="text-sm text-foreground mt-1">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle size={16} className="text-warning" />
            实时预警
          </h3>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-3 rounded-xl bg-gray-50/60 border-l-2 border-l-destructive">
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${alert.level === 'danger' ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'}`}>
                    {alert.type}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{alert.time}</span>
                </div>
                <p className="text-sm text-foreground mt-1.5">{alert.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart + Traceability */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Violation Trend Chart */}
        <div className="lg:col-span-2 glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">近7天违规趋势</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={violationTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94A3B8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)' }}
              />
              <Area type="monotone" dataKey="未戴口罩" stroke="#F97316" fill="#F97316" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="未戴工帽" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="违规操作" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Traceability Overview */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Eye size={16} className="text-primary" />
            食材溯源概览
          </h3>
          <div className="space-y-3">
            {traceabilityData.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50/60">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-[11px] text-muted-foreground">{item.supplier} · {item.batchNo}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.status === '正常' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
