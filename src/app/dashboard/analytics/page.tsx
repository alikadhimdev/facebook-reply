"use client";

import { 
  BarChart3, 
  TrendingUp, 
  MessageCircle, 
  Zap, 
  AlertCircle,
  Download,
  Calendar,
  Filter,
  ArrowUpRight
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { cn } from "@/lib/utils";

const dailyStats = [
  { name: '12 AM', messages: 120, comments: 450 },
  { name: '4 AM', messages: 80, comments: 200 },
  { name: '8 AM', messages: 450, comments: 800 },
  { name: '12 PM', messages: 900, comments: 1500 },
  { name: '4 PM', messages: 1200, comments: 2200 },
  { name: '8 PM', messages: 1500, comments: 2500 },
];

const templateStats = [
  { name: 'ترحيب', value: 45 },
  { name: 'تفاصيل', value: 25 },
  { name: 'أسعار', value: 20 },
  { name: 'أخرى', value: 10 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#d946ef', '#f43f5e'];

const StatBox = ({ label, value, trend, trendValue, icon: Icon, color }: any) => (
  <div className="glass-morphism p-8 rounded-[2.5rem] relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
    <div className={cn("absolute top-0 right-0 w-32 h-32 blur-3xl opacity-10 rounded-full -mr-16 -mt-16", color)} />
    <div className="relative z-10 flex flex-col gap-6">
      <div className="flex items-center justify-between">
         <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", color.replace('bg-', 'bg-').replace('-500', '/10'))}>
            <Icon className={cn("w-7 h-7", color.replace('bg-', 'text-'))} />
         </div>
         <div className={cn(
           "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black italic",
           trend === 'up' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
         )}>
           {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingUp className="w-4 h-4 rotate-180" />}
           {trendValue}
         </div>
      </div>
      <div>
        <p className="text-sm text-muted-foreground font-black mb-1 uppercase tracking-widest">{label}</p>
        <h3 className="text-4xl font-black tracking-tighter">{value}</h3>
      </div>
    </div>
  </div>
);

export default function AnalyticsPage() {
  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gradient tracking-tight">التحليلات المتقدمة</h1>
          <p className="text-muted-foreground font-medium mt-1">تحليل مفصل لأداء البوت وتفاعلات المستخدمين مع إمكانية التصدير.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-card border px-6 py-3 rounded-2xl font-bold hover:bg-muted transition-all shadow-sm">
             <Calendar className="w-5 h-5" />
             <span>آخر 30 يوم</span>
          </button>
          <button className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/25">
             <Download className="w-5 h-5" />
             <span>تصدير CSV</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatBox label="إجمالي التفاعل" value="158.4K" trend="up" trendValue="+18%" icon={MessageCircle} color="bg-blue-500" />
        <StatBox label="معدل التحويل" value="12.8%" trend="up" trendValue="+5%" icon={Zap} color="bg-purple-500" />
        <StatBox label="وقت الاستجابة ال" value="1.2s" trend="down" trendValue="-0.4s" icon={TrendingUp} color="bg-pink-500" />
        <StatBox label="مساهمة البوت" value="94%" trend="up" trendValue="+2%" icon={BarChart3} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 glass-morphism p-10 rounded-[3rem] space-y-8">
            <div className="flex items-center justify-between">
                <div>
                   <h3 className="text-2xl font-black italic">الحركة المباشرة (Live Traffic)</h3>
                   <p className="text-xs text-muted-foreground font-bold mt-1 uppercase tracking-wider">مقارنة بين التعليقات والرسائل المرسلة</p>
                </div>
                <div className="flex gap-2">
                    <div className="flex items-center gap-2 bg-blue-500/10 px-3 py-1 rounded-full">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span className="text-[10px] font-black italic">التعليقات</span>
                    </div>
                     <div className="flex items-center gap-2 bg-purple-500/10 px-3 py-1 rounded-full">
                        <div className="w-2 h-2 bg-purple-500 rounded-full" />
                        <span className="text-[10px] font-black italic">الرسائل</span>
                    </div>
                </div>
            </div>
            <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dailyStats}>
                        <defs>
                            <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#64748b' }} dy={15} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#64748b' }} dx={-15} />
                        <Tooltip 
                            contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }}
                            itemStyle={{ fontWeight: 800, fontSize: '12px' }}
                            labelStyle={{ fontWeight: 900, fontSize: '14px', marginBottom: '8px', color: '#0f172a' }}
                        />
                        <Area type="monotone" dataKey="comments" stroke="#3b82f6" strokeWidth={4} fill="url(#blueGrad)" />
                        <Area type="monotone" dataKey="messages" stroke="#8b5cf6" strokeWidth={4} fill="url(#purpleGrad)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="glass-morphism p-10 rounded-[3rem] space-y-8 flex flex-col justify-between">
            <h3 className="text-2xl font-black italic">أكثر القوالب استخداماً</h3>
            <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={templateStats}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={8}
                            dataKey="value"
                        >
                            {templateStats.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip 
                             contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="space-y-4">
                {templateStats.map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                            <span className="text-sm font-bold text-muted-foreground">{item.name}</span>
                        </div>
                        <span className="font-black italic text-sm">{item.value}%</span>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <div className="glass-morphism p-10 rounded-[3rem] border-red-500/10">
         <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black italic">سجل الأخطاء التقنية (System Errors)</h3>
         </div>
         <div className="space-y-4">
            {[
              { msg: "فشل الاتصال بـ Facebook Graph API", code: "API_500", time: "01:24 PM" },
              { msg: "خطأ في معالجة قالب 'أسعار' لمستخدم محدد", code: "TEMPLATE_ERR", time: "11:45 AM" },
              { msg: "تجاوز حد معدل الطلب لـ Webhook", code: "RATE_LIMIT_EXCEEDED", time: "09:12 AM" }
            ].map((err, i) => (
                <div key={i} className="flex items-center justify-between bg-muted/30 p-5 rounded-2xl border border-dashed hover:border-red-500/30 transition-all group overflow-hidden relative">
                    <div className="flex items-center gap-4 relative z-10 text-right">
                        <div className="w-10 h-10 rounded-xl bg-red-500/5 flex items-center justify-center shrink-0">
                            <ArrowUpRight className="w-5 h-5 text-red-400 opacity-50 transition-all group-hover:opacity-100 group-hover:scale-110" />
                        </div>
                        <div className="space-y-1">
                            <p className="font-bold text-sm">{err.msg}</p>
                            <p className="text-[10px] text-muted-foreground font-black italic uppercase tracking-wider">{err.code}</p>
                        </div>
                    </div>
                    <span className="text-xs font-black italic text-muted-foreground/50">{err.time}</span>
                </div>
            ))}
         </div>
         <button className="w-full mt-6 py-4 bg-muted hover:bg-muted/80 rounded-2xl text-xs font-black transition-all">
            عرض كافة سجلات الأخطاء
         </button>
      </div>
    </div>
  );
}
