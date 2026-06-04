import { useState } from 'react';
import {
  Palette, FileBarChart, Shield, GitBranch,
  Check, Monitor, Smartphone, Save
} from 'lucide-react';
import { permissionRoles } from '../data/mockData';

const tabs = [
  { id: 'appearance', label: '界面定制', icon: Palette },
  { id: 'reports', label: '报表模板', icon: FileBarChart },
  { id: 'permissions', label: '权限管理', icon: Shield },
  { id: 'workflow', label: '流程配置', icon: GitBranch },
];

const themeColors = ['#2563EB', '#0891B2', '#0F172A', '#7C3AED', '#059669', '#DC2626'];
type ThemeMode = 'light' | 'dark' | 'auto';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('appearance');
  const [selectedColor, setSelectedColor] = useState('#2563EB');
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-foreground">系统设置</h2>
        <p className="text-sm text-muted-foreground mt-1">个性化定制 · 灵活适配</p>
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

      {/* Appearance */}
      {activeTab === 'appearance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-5 space-y-5">
            <h4 className="text-sm font-semibold">主题模式</h4>
            <div className="flex gap-3">
              {(['light', 'dark', 'auto'] as ThemeMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setThemeMode(mode)}
                  className={`flex-1 p-4 rounded-xl border-2 text-center transition-all ${
                    themeMode === mode ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {mode === 'light' ? <Monitor size={24} className="mx-auto mb-1 text-foreground" /> :
                   mode === 'dark' ? <Monitor size={24} className="mx-auto mb-1 text-gray-400" /> :
                   <Smartphone size={24} className="mx-auto mb-1 text-muted-foreground" />}
                  <p className="text-xs font-medium mt-1">
                    {mode === 'light' ? '浅色模式' : mode === 'dark' ? '深色模式' : '跟随系统'}
                  </p>
                  {themeMode === mode && <Check size={14} className="mx-auto mt-1 text-primary" />}
                </button>
              ))}
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">主题色</h4>
              <div className="flex gap-3">
                {themeColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className="w-10 h-10 rounded-xl transition-all duration-200 hover:scale-110 relative"
                    style={{ backgroundColor: color }}
                  >
                    {selectedColor === color && (
                      <Check size={16} className="text-white absolute inset-0 m-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
              <Save size={16} /> 保存设置
            </button>
          </div>

          <div className="glass-card p-5">
            <h4 className="text-sm font-semibold mb-3">界面预览</h4>
            <div className="p-4 rounded-xl border-2 border-dashed border-gray-200 space-y-3">
              <div className="h-3 w-24 rounded-full" style={{ backgroundColor: selectedColor }} />
              <div className="flex gap-2">
                <div className="h-20 w-16 rounded-lg bg-gray-100" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-2 w-3/4 rounded bg-gray-200" />
                  <div className="h-2 w-1/2 rounded bg-gray-200" />
                  <div className="h-2 w-2/3 rounded bg-gray-200" />
                </div>
              </div>
              <div className="h-8 w-full rounded-lg" style={{ backgroundColor: selectedColor, opacity: 0.2 }} />
              <div className="flex gap-2">
                <div className="h-6 flex-1 rounded opacity-50" style={{ backgroundColor: selectedColor }} />
                <div className="h-6 w-20 rounded" style={{ backgroundColor: selectedColor }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reports */}
      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: '食品安全月报', desc: '违规统计 · 溯源汇总 · 卫生评分', icon: FileBarChart },
            { name: '运营数据周报', desc: '菜品销售 · 库存消耗 · 营收统计', icon: FileBarChart },
            { name: '财务报表', desc: '收支明细 · 利润分析 · 对账核销', icon: FileBarChart },
            { name: '员工考核报表', desc: '考勤统计 · 操作记录 · 培训情况', icon: FileBarChart },
            { name: '师生满意度报告', desc: '评价分析 · 反馈汇总 · 改进建议', icon: FileBarChart },
            { name: '自定义报表', desc: '自由配置维度 · 指标 · 展示样式', icon: FileBarChart },
          ].map((r) => (
            <div key={r.name} className="glass-card p-4 glass-hover cursor-pointer">
              <div className="p-2 w-fit rounded-lg bg-primary/10 mb-3">
                <r.icon size={20} className="text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{r.name}</h4>
              <p className="text-xs text-muted-foreground mb-3">{r.desc}</p>
              <button className="text-xs text-primary font-medium hover:underline">
                配置模板 →
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Permissions */}
      {activeTab === 'permissions' && (
        <div className="space-y-4">
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
            新增角色
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {permissionRoles.map((role) => (
              <div key={role.id} className="glass-card p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">{role.role}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{role.users}位用户</p>
                  </div>
                  <button className="text-xs text-primary hover:underline">编辑</button>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{role.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {role.permissions.map((p) => (
                    <span key={p} className="px-2 py-0.5 rounded-md bg-primary/5 text-primary text-[10px] font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Workflow */}
      {activeTab === 'workflow' && (
        <div className="space-y-4">
          {[
            { name: '食材采购审批流程', steps: ['申购申请', '经理审核', '采购执行', '入库验收'], active: true },
            { name: '菜品留样流程', steps: ['菜品取样', '标签登记', '留样保存', '定期检查'], active: true },
            { name: '卫生检查流程', steps: ['区域划分', '每日检查', '评分记录', '整改跟踪'], active: true },
            { name: '意见反馈处理流程', steps: ['师生提交', '分类分派', '处理回复', '回访确认'], active: true },
          ].map((wf) => (
            <div key={wf.name} className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-foreground">{wf.name}</h4>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${wf.active ? 'bg-success/10 text-success' : 'bg-gray-200 text-muted-foreground'}`}>
                  {wf.active ? '启用中' : '已停用'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {wf.steps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2 flex-1">
                    <div className="flex-1 py-2.5 px-2 rounded-lg bg-primary/5 text-center">
                      <span className="text-[10px] text-muted-foreground">步骤 {i + 1}</span>
                      <p className="text-xs font-medium text-foreground mt-0.5">{step}</p>
                    </div>
                    {i < wf.steps.length - 1 && (
                      <div className="w-4 h-0.5 bg-gray-200 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
