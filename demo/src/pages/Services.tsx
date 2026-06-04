import { useState } from 'react';
import {
  Megaphone, ShoppingBag, CreditCard, MessageSquare,
  Eye, Clock, CheckCircle, AlertCircle, Send, Reply
} from 'lucide-react';
import { announcements, bookings, consumptionRecords, feedbacks } from '../data/mockData';

const tabs = [
  { id: 'announcements', label: '宣传公告', icon: Megaphone },
  { id: 'bookings', label: '餐品预订', icon: ShoppingBag },
  { id: 'consumption', label: '消费结算', icon: CreditCard },
  { id: 'feedback', label: '意见反馈', icon: MessageSquare },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState('announcements');

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-foreground">师生服务</h2>
        <p className="text-sm text-muted-foreground mt-1">便捷服务 · 双向互动</p>
      </div>

      <div className="flex gap-1 p-1 rounded-2xl bg-gray-100/60 w-fit flex-wrap">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === id ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {/* Announcements */}
      {activeTab === 'announcements' && (
        <div className="space-y-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
            发布新内容
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {announcements.map((a) => (
              <div key={a.id} className="glass-card p-4 glass-hover cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    a.category === '通知' ? 'bg-primary/10 text-primary' :
                    a.category === '科普' ? 'bg-success/10 text-success' :
                    'bg-accent/10 text-accent'
                  }`}>{a.category}</span>
                  <span className="text-[11px] text-muted-foreground">{a.date}</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">{a.title}</h4>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Eye size={12} /> {a.views}</span>
                  <button className="text-primary hover:underline">查看详情 →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookings */}
      {activeTab === 'bookings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookings.map((b) => {
            const percent = Math.round((b.booked / b.max) * 100);
            return (
              <div key={b.id} className="glass-card p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">{b.name}</h4>
                    <p className="text-xl font-bold text-primary mt-1">¥{b.price}</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground bg-gray-100 px-2 py-1 rounded-lg">
                    <Clock size={12} /> {b.time}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">已预订</span>
                    <span className="font-bold text-foreground">{b.booked}/{b.max}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${percent > 80 ? 'bg-destructive' : percent > 50 ? 'bg-accent' : 'bg-primary'}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
                <button className="mt-4 w-full py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
                  立即预订
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Consumption */}
      {activeTab === 'consumption' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground">本月消费</p>
              <p className="text-2xl font-bold text-foreground mt-1">¥1,286</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground">消费次数</p>
              <p className="text-2xl font-bold text-foreground mt-1">48次</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground">账户余额</p>
              <p className="text-2xl font-bold text-primary mt-1">¥314.50</p>
            </div>
          </div>
          <div className="glass-card overflow-hidden">
            <h4 className="text-sm font-semibold p-5 pb-3">消费记录</h4>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">时间</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">项目</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">金额</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">支付方式</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">状态</th>
                </tr>
              </thead>
              <tbody>
                {consumptionRecords.map((r) => (
                  <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-2.5 px-4 text-xs">{r.time}</td>
                    <td className="py-2.5 px-4 text-xs">{r.item}</td>
                    <td className="py-2.5 px-4 text-xs font-mono font-bold">¥{r.amount}</td>
                    <td className="py-2.5 px-4 text-xs">{r.method}</td>
                    <td className="py-2.5 px-4">
                      <span className="flex items-center gap-1 text-xs text-success">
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

      {/* Feedback */}
      {activeTab === 'feedback' && (
        <div className="space-y-4">
          {feedbacks.map((fb) => (
            <div key={fb.id} className="glass-card p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-xs font-bold">
                    {fb.user[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{fb.user}</p>
                    <p className="text-[11px] text-muted-foreground">{fb.time}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  fb.status === '已回复' ? 'bg-success/10 text-success' :
                  fb.status === '处理中' ? 'bg-primary/10 text-primary' :
                  'bg-warning/10 text-warning'
                }`}>
                  {fb.status === '已回复' ? <CheckCircle size={10} className="inline mr-0.5" /> :
                   fb.status === '处理中' ? <AlertCircle size={10} className="inline mr-0.5" /> :
                   <Clock size={10} className="inline mr-0.5" />}
                  {fb.status}
                </span>
              </div>
              <p className="text-sm text-foreground bg-gray-50/60 p-3 rounded-xl mb-2">{fb.content}</p>
              {fb.reply && (
                <div className="ml-4 p-3 rounded-xl bg-primary/5 border-l-2 border-primary/30">
                  <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <Reply size={12} /> 管理员回复
                  </p>
                  <p className="text-sm text-foreground">{fb.reply}</p>
                </div>
              )}
              {!fb.reply && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    placeholder="输入回复内容..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary-dark transition-colors flex items-center gap-1">
                    <Send size={12} /> 回复
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
