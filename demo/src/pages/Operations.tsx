import { useState } from 'react';
import {
  Utensils, Package, Users, Wallet, Star, TrendingUp,
  Plus, Download, Edit, ToggleLeft, ToggleRight, AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dishes, inventory, employees, finances } from '../data/mockData';

const tabs = [
  { id: 'dishes', label: '菜品管理', icon: Utensils },
  { id: 'inventory', label: '库存管理', icon: Package },
  { id: 'employees', label: '员工管理', icon: Users },
  { id: 'finance', label: '财务管理', icon: Wallet },
];

export default function Operations() {
  const [activeTab, setActiveTab] = useState('dishes');

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-foreground">食堂运营管理</h2>
        <p className="text-sm text-muted-foreground mt-1">精细化运营 · 数字化管控</p>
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

      {/* Dishes */}
      {activeTab === 'dishes' && (
        <div className="space-y-4">
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
              <Plus size={16} /> 新增菜品
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dishes.map((d) => (
              <div key={d.id} className="glass-card p-4 glass-hover">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">{d.image}</div>
                    <div>
                      <h4 className="font-semibold text-foreground">{d.name}</h4>
                      <span className="text-xs text-muted-foreground">{d.category}</span>
                    </div>
                  </div>
                  <div className={`transition-colors ${d.onSale ? 'text-success' : 'text-muted-foreground'}`}>
                    {d.onSale ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">¥{d.price}</span>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Star size={12} className="text-warning" /> {d.rating}</span>
                    <span>月售 {d.sales}</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button className="flex-1 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                    <Edit size={12} /> 编辑
                  </button>
                  <button className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1 ${
                    d.onSale ? 'text-destructive border border-destructive/20 hover:bg-destructive/5' : 'text-success border border-success/20 hover:bg-success/5'
                  }`}>
                    {d.onSale ? '下架' : '上架'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inventory */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
              <Plus size={16} /> 入库登记
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              出库领用
            </button>
          </div>
          <div className="glass-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">食材名称</th>
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">类别</th>
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">库存量</th>
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">单位</th>
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">阈值</th>
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">状态</th>
                  <th className="text-left py-3 px-4 text-xs text-muted-foreground">操作</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item.id} className={`border-b border-gray-50 hover:bg-gray-50/50 ${item.status === '不足' ? 'bg-destructive/5' : ''}`}>
                    <td className="py-3 px-4 text-xs font-medium">{item.name}</td>
                    <td className="py-3 px-4 text-xs">{item.category}</td>
                    <td className="py-3 px-4 text-xs font-mono font-bold">{item.stock}</td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{item.unit}</td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{item.threshold}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 w-fit ${
                        item.status === '不足' ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'
                      }`}>
                        {item.status === '不足' && <AlertTriangle size={10} />}
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-primary text-xs hover:underline">调整</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Employees */}
      {activeTab === 'employees' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {employees.map((emp) => {
              const certExpiring = new Date(emp.healthCert) < new Date('2024-08-01');
              return (
                <div key={emp.id} className="glass-card p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg ${
                      emp.status === '在岗' ? 'bg-gradient-to-br from-primary to-primary-light' : 'bg-gray-300'
                    }`}>
                      {emp.name[0]}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{emp.name}</h4>
                      <p className="text-xs text-muted-foreground">{emp.role}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      emp.status === '在岗' ? 'bg-success/10 text-success' : 'bg-gray-200 text-gray-500'
                    }`}>{emp.status}</span>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <div className="flex-1 p-2 rounded-lg bg-gray-50 text-center">
                      <p className="text-muted-foreground">月考勤</p>
                      <p className="font-bold text-foreground">{emp.attendance}天</p>
                    </div>
                    <div className={`flex-1 p-2 rounded-lg text-center ${certExpiring ? 'bg-destructive/5' : 'bg-gray-50'}`}>
                      <p className="text-muted-foreground">健康证</p>
                      <p className={`font-bold ${certExpiring ? 'text-destructive' : 'text-foreground'}`}>
                        {emp.healthCert}
                        {certExpiring && <AlertTriangle size={12} className="inline ml-1 text-destructive" />}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Finance */}
      {activeTab === 'finance' && (
        <div className="space-y-5">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5 text-center">
              <p className="text-xs text-muted-foreground mb-1">今日收入</p>
              <p className="text-3xl font-bold text-success">¥{finances.today.income.toLocaleString()}</p>
              <p className="text-xs text-success mt-1">↑ 8.3%</p>
            </div>
            <div className="glass-card p-5 text-center">
              <p className="text-xs text-muted-foreground mb-1">今日支出</p>
              <p className="text-3xl font-bold text-destructive">¥{finances.today.expense.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">食材采购为主</p>
            </div>
            <div className="glass-card p-5 text-center">
              <p className="text-xs text-muted-foreground mb-1">今日利润</p>
              <p className="text-3xl font-bold text-primary">¥{finances.today.profit.toLocaleString()}</p>
              <p className="text-xs text-success mt-1">利润率 56.5%</p>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="glass-card p-5">
            <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-primary" />
              本月收支趋势
            </h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[
                { week: '第1周', 收入: 210000, 支出: 95000 },
                { week: '第2周', 收入: 225000, 支出: 102000 },
                { week: '第3周', 收入: 198000, 支出: 88000 },
                { week: '第4周', 收入: 223200, 支出: 107400 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)' }} />
                <Bar dataKey="收入" fill="#2563EB" radius={[4, 4, 0, 0]} />
                <Bar dataKey="支出" fill="#F97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Transactions */}
          <div className="glass-card overflow-hidden">
            <div className="flex items-center justify-between p-5 pb-3">
              <h4 className="text-sm font-semibold">交易明细</h4>
              <button className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                <Download size={14} /> 导出报表
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">时间</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">类型</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">类别</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">金额</th>
                  <th className="text-left py-2 px-4 text-xs text-muted-foreground">支付方式</th>
                </tr>
              </thead>
              <tbody>
                {finances.transactions.map((t) => (
                  <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-2.5 px-4 text-xs">{t.time}</td>
                    <td className="py-2.5 px-4">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${t.type === '收入' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                        {t.type}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-xs">{t.category}</td>
                    <td className="py-2.5 px-4 text-xs font-mono font-bold">¥{t.amount.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-xs text-muted-foreground">{t.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
