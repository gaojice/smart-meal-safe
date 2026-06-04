import { useState } from 'react';
import {
  Camera, Video, Search, FileText, Shield, Bell,
  Play, Download, Eye, AlertTriangle, CheckCircle, XCircle, Clock
} from 'lucide-react';
import { aiEvents, traceabilityData, safetyRecords, hygieneData, alerts } from '../data/mockData';

const tabs = [
  { id: 'ai-monitor', label: 'AI抓拍监控', icon: Camera },
  { id: 'live-view', label: '后厨实时画面', icon: Video },
  { id: 'traceability', label: '食材溯源', icon: Search },
  { id: 'records', label: '安全台账', icon: FileText },
  { id: 'hygiene', label: '卫生监测', icon: Shield },
  { id: 'alerts', label: '风险预警', icon: Bell },
];

export default function FoodSafety() {
  const [activeTab, setActiveTab] = useState('ai-monitor');

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-foreground">食品安全监管</h2>
        <p className="text-sm text-muted-foreground mt-1">AI智能监管体系 · 全流程食品安全管控</p>
      </div>

      {/* Tab Bar */}
      <div className="flex gap-1 p-1 rounded-2xl bg-gray-100/60 w-fit flex-wrap">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === id
                ? 'bg-white text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in duration-300">
        {/* AI Monitor */}
        {activeTab === 'ai-monitor' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Camera Grid */}
            {[1, 2, 3, 4].map((cam) => (
              <div key={cam} className="glass-card overflow-hidden">
                <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
                  <div className="text-center">
                    <Camera size={32} className="text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-400 text-xs">后厨{cam === 1 ? 'A' : cam === 2 ? 'B' : cam === 3 ? 'C' : '储物'}区</p>
                  </div>
                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                    <span className="text-[10px] text-white/80 font-medium">LIVE</span>
                  </div>
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/50 text-white text-[10px]">AI监控中</span>
                </div>
              </div>
            ))}
            {/* Recent violations table */}
            <div className="lg:col-span-3 glass-card p-5">
              <h4 className="text-sm font-semibold mb-3">违规记录</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground font-medium">时间</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground font-medium">摄像头</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground font-medium">违规类型</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground font-medium">描述</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground font-medium">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aiEvents.map((e) => (
                      <tr key={e.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="py-2.5 px-2 text-xs">{e.time}</td>
                        <td className="py-2.5 px-2 text-xs">{e.camera}</td>
                        <td className="py-2.5 px-2">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${e.level === 'danger' ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'}`}>
                            {e.type}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-xs">{e.desc}</td>
                        <td className="py-2.5 px-2">
                          <button className="text-primary text-xs hover:underline flex items-center gap-1">
                            <Eye size={12} /> 查看
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Live View */}
        {activeTab === 'live-view' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {['后厨A区', '后厨B区', '后厨C区', '储物间', '就餐区一楼', '冷库'].map((area) => (
              <div key={area} className="glass-card overflow-hidden">
                <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
                  <Video size={40} className="text-gray-500" />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-[10px] text-white/80 font-medium">LIVE</span>
                  </div>
                  <span className="absolute bottom-2 left-2 text-white/70 text-xs">{area}</span>
                  <button className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors">
                    <Play size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Traceability */}
        {activeTab === 'traceability' && (
          <div className="space-y-4">
            <div className="glass-card p-5 flex gap-3">
              <input
                type="text"
                placeholder="输入食材名称或批次号进行溯源查询..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors flex items-center gap-2">
                <Search size={16} /> 溯源查询
              </button>
            </div>
            <div className="glass-card p-5">
              <h4 className="text-sm font-semibold mb-3">食材溯源档案</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">溯源编号</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">食材名称</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">供应商</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">批次号</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">入库日期</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">数量</th>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {traceabilityData.map((item) => (
                      <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="py-2.5 px-2 text-xs font-mono">{item.id}</td>
                        <td className="py-2.5 px-2 text-xs font-medium">{item.name}</td>
                        <td className="py-2.5 px-2 text-xs">{item.supplier}</td>
                        <td className="py-2.5 px-2 text-xs font-mono">{item.batchNo}</td>
                        <td className="py-2.5 px-2 text-xs">{item.inStock}</td>
                        <td className="py-2.5 px-2 text-xs">{item.quantity}</td>
                        <td className="py-2.5 px-2">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.status === '正常' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Safety Records */}
        {activeTab === 'records' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
                <FileText size={16} /> 生成今日台账
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                <Download size={16} /> 导出台账
              </button>
            </div>
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left py-3 px-4 text-xs text-muted-foreground">日期</th>
                    <th className="text-left py-3 px-4 text-xs text-muted-foreground">记录类型</th>
                    <th className="text-left py-3 px-4 text-xs text-muted-foreground">内容摘要</th>
                    <th className="text-left py-3 px-4 text-xs text-muted-foreground">数量</th>
                    <th className="text-left py-3 px-4 text-xs text-muted-foreground">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {safetyRecords.map((r, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="py-3 px-4 text-xs">{r.date}</td>
                      <td className="py-3 px-4 text-xs font-medium">{r.type}</td>
                      <td className="py-3 px-4 text-xs">{r.content}</td>
                      <td className="py-3 px-4 text-xs">{r.count}条</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-success/10 text-success flex items-center gap-1 w-fit">
                          <CheckCircle size={12} /> {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Hygiene */}
        {activeTab === 'hygiene' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hygieneData.map((h) => (
              <div key={h.area} className="glass-card p-5">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="font-semibold text-foreground">{h.area}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    h.status === '优秀' ? 'bg-success/10 text-success' :
                    h.status === '良好' ? 'bg-primary/10 text-primary' :
                    'bg-warning/10 text-warning'
                  }`}>{h.status}</span>
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className={`text-4xl font-bold ${
                    h.score >= 90 ? 'text-success' : h.score >= 80 ? 'text-primary' : 'text-warning'
                  }`}>{h.score}</span>
                  <span className="text-sm text-muted-foreground mb-1">分</span>
                </div>
                <p className="text-xs text-muted-foreground">最近检查: {h.lastCheck}</p>
              </div>
            ))}
          </div>
        )}

        {/* Alerts */}
        {activeTab === 'alerts' && (
          <div className="space-y-3">
            {[
              ...alerts,
              { id: 5, type: '操作违规', content: '厨师李四本周累计违规操作3次，需加强培训', level: 'warning', time: '1天前' },
              { id: 6, type: '证件到期', content: '帮厨赵六健康证已过期2天，需立即处理', level: 'danger', time: '2天前' },
            ].map((a) => (
              <div key={a.id} className="glass-card p-4 flex items-start gap-3">
                <div className={`p-2 rounded-xl flex-shrink-0 ${a.level === 'danger' ? 'bg-destructive/10' : 'bg-warning/10'}`}>
                  {a.level === 'danger' ? <XCircle size={18} className="text-destructive" /> : <AlertTriangle size={18} className="text-warning" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${a.level === 'danger' ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'}`}>
                      {a.type}
                    </span>
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Clock size={11} /> {a.time}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">{a.content}</p>
                </div>
                <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary-dark transition-colors">
                  处理
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
