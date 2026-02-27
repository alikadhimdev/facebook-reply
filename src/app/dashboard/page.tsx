"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useBotStore } from "@/store/useBotStore";
import { 
  Activity, 
  MessageSquare, 
  Users, 
  AlertCircle,
  TrendingUp,
  Zap,
  Bot
} from "lucide-react";
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { cn } from "@/lib/utils";

const data = [
  { name: 'السبت', value: 400 },
  { name: 'الأحد', value: 300 },
  { name: 'الاثنين', value: 600 },
  { name: 'الثلاثاء', value: 800 },
  { name: 'الأربعاء', value: 500 },
  { name: 'الخميس', value: 900 },
  { name: 'الجمعة', value: 700 },
];

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="glass-morphism p-6 rounded-3xl space-y-4 hover:scale-[1.02] transition-transform duration-300">
    <div className="flex items-center justify-between">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      {trend && (
        <div className={cn(
          "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black",
          trend === 'up' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
        )}>
          {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
          {change}
        </div>
      )}
    </div>
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground font-bold">{title}</p>
      <h3 className="text-3xl font-black">{value}</h3>
    </div>
  </div>
);

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { isActive, toggleBot, stats } = useBotStore();

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gradient">مرحباً بك، {user?.name} 👋</h1>
          <p className="text-muted-foreground font-medium mt-1">إليك نظرة عامة على أداء البوت اليوم.</p>
        </div>
        <div className="flex gap-3">
          <div className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all",
              isActive ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
          )}>
            <div className={cn("w-2 h-2 rounded-full", isActive ? "bg-green-500 animate-pulse" : "bg-red-500")} />
            <span className="text-sm font-black italic uppercase">{isActive ? "البوت متصل" : "البوت متوقف"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="إجمالي التعليقات" value={stats.comments.toLocaleString()} change="+12%" icon={MessageSquare} trend="up" />
        <StatCard title="الرسائل المرسلة" value={stats.messages.toLocaleString()} change="+5%" icon={Zap} trend="up" />
        <StatCard title="المستخدمين النشطين" value={stats.users.toLocaleString()} change="+8%" icon={Users} trend="up" />
        <StatCard title="أخطاء النظام" value={stats.errors.toLocaleString()} change="-20%" icon={AlertCircle} trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-morphism p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">نشاط البوت الأسبوعي</h3>
            <select className="bg-muted px-3 py-1.5 rounded-lg text-xs font-bold outline-none border-none">
              <option>آخر 7 أيام</option>
              <option>آخر 30 يوم</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700 }} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontFamily: 'var(--cairo-font)' }}
                  labelStyle={{ fontWeight: 800, marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-morphism p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">آخر النشاطات</h3>
          <div className="space-y-6">
            {[
              { user: "أحمد محمد", action: "رد تلقائي على تعليق", time: "منذ دقيقتين", icon: MessageSquare },
              { user: "سارة علي", action: "رسالة خاصة مرسلة", time: "منذ 5 دقائق", icon: Zap },
              { user: "خالد سعيد", action: "رد تلقائي على تعليق", time: "منذ 12 دقيقة", icon: MessageSquare },
              { user: "منى حسن", action: "رسالة خاصة مرسلة", time: "منذ 15 دقيقة", icon: Zap },
            ].map((activity, i) => (activity.user !== "" && (
              <div key={i} className="flex gap-4 items-start group">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black">{activity.user}</p>
                    <span className="text-[10px] text-muted-foreground font-bold">{activity.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.action}</p>
                </div>
              </div>
            )))}
          </div>
          <button className="w-full py-3 bg-muted hover:bg-muted/80 rounded-xl text-xs font-black transition-colors">
            عرض كل السجلات
          </button>
        </div>
      </div>

      <div className="glass-morphism p-8 rounded-3xl space-y-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8">
              <Bot className="w-24 h-24 text-primary/5 -rotate-12" />
          </div>
          <div className="relative z-10 space-y-2">
              <h3 className="text-xl font-black">تحكم سريع في البوت</h3>
              <p className="text-sm text-muted-foreground max-w-lg">يمكنك تفعيل أو تعطيل ميزات الرد التلقائي بسرعة من هنا. الإعدادات المتقدمة متوفرة في صفحة التحكم.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 pt-4">
              <div className="bg-background/50 p-6 rounded-2xl border flex items-center justify-between">
                  <span className="font-bold text-sm">حالة التشغيل العامة</span>
                  <button 
                    onClick={toggleBot}
                    className={cn(
                        "w-12 h-6 rounded-full relative p-1 transition-colors duration-300",
                        isActive ? "bg-primary" : "bg-muted"
                    )}
                  >
                      <div className={cn(
                          "w-4 h-4 bg-white rounded-full transition-transform duration-300",
                          isActive ? "mr-auto" : "ml-auto"
                      )} />
                  </button>
              </div>
              <div className="bg-background/50 p-6 rounded-2xl border flex items-center justify-between opacity-50 grayscale cursor-not-allowed">
                  <span className="font-bold text-sm">الردود بالذكاء الاصطناعي</span>
                  <div className="w-12 h-6 bg-muted rounded-full relative p-1">
                      <div className="w-4 h-4 bg-white rounded-full ml-auto" />
                  </div>
              </div>
              <div className="bg-background/50 p-6 rounded-2xl border flex items-center justify-between">
                  <span className="font-bold text-sm">حماية السبام</span>
                  <div className="w-12 h-6 bg-green-500 rounded-full relative p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full mr-auto" />
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}
