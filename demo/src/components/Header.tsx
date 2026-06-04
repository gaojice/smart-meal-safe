import { Bell, Brain, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-3 bg-white/60 backdrop-blur-xl border-b border-white/30">
      {/* Breadcrumb / Page title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10">
          <Brain size={16} className="text-primary" />
          <span className="text-xs font-medium text-primary">AI 监管引擎运行中</span>
          <Zap size={14} className="text-accent animate-pulse" />
        </div>
        <span className="text-xs text-muted-foreground ml-2">
          今日已处理 <strong className="text-foreground">2,847</strong> 条监控数据
        </span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-xl hover:bg-gray-100/60 transition-colors">
          <Bell size={20} className="text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-destructive text-white text-[10px] font-bold flex items-center justify-center">3</span>
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100/60">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
            管
          </div>
          <span className="text-sm font-medium text-foreground">管理员</span>
        </div>
      </div>
    </header>
  );
}
