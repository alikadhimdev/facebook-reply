"use client";

import { useState } from "react";
import { 
  Settings, 
  Facebook, 
  Shield, 
  Key, 
  Globe, 
  Activity, 
  Save, 
  RefreshCw,
  Eye,
  EyeOff,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Server,
  Zap,
  Lock
} from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [showToken, setShowToken] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        toast.success("تم تحديث الإعدادات والأمان بنجاح");
    }, 1500);
  };

  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gradient tracking-tight">الإعدادات والأمان</h1>
          <p className="text-muted-foreground font-medium mt-1">إدارة مفاتيح الربط، الحالة الفنية للنظام، وإعدادات Webhook.</p>
        </div>
        <button 
           onClick={handleSave}
           disabled={loading}
           className="flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-[1.5rem] font-black shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70"
        >
            {loading ? <RefreshCw className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
            <span>حفظ الإعدادات النهائية</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* FB Token Management */}
        <div className="lg:col-span-2 space-y-8">
            <div className="glass-morphism p-10 rounded-[3rem] space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5">
                    <Facebook className="w-32 h-32 text-blue-600" />
                </div>
                <div className="flex items-center gap-3 relative z-10 text-right">
                    <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600">
                        <Key className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black italic">إدارة وصول فيسبوك</h3>
                        <p className="text-xs text-muted-foreground font-black italic uppercase tracking-wider">Facebook Graph API Integration</p>
                    </div>
                </div>

                <div className="space-y-6 pt-4 relative z-10">
                    <div className="space-y-3 text-right">
                        <label className="text-sm font-black italic">رمز وصول الصفحة (Page Access Token)</label>
                        <div className="relative group">
                            <input 
                                type={showToken ? "text" : "password"} 
                                defaultValue="EAAGm0PX4ZCpsBAF7...MOCK_TOKEN...8O90aslkdj123"
                                className="w-full pr-6 pl-12 py-4 bg-muted/50 border border-border rounded-2xl focus:border-blue-500/50 outline-none transition-all font-mono text-sm"
                            />
                            <button 
                                onClick={() => setShowToken(!showToken)}
                                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-xl transition-all"
                            >
                                {showToken ? <EyeOff className="w-5 h-5 opacity-50" /> : <Eye className="w-5 h-5 opacity-50" />}
                            </button>
                        </div>
                        <p className="text-[10px] text-muted-foreground font-bold">يرجى التأكد من أن هذا الرمز يمتلك صلاحيات `pages_messaging` و `pages_read_engagement`.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3 text-right">
                             <label className="text-sm font-black italic">معرف الصفحة (Page ID)</label>
                             <input type="text" defaultValue="1029384756" className="w-full px-6 py-4 bg-muted/50 border border-border rounded-2xl outline-none" />
                        </div>
                        <div className="space-y-3 text-right">
                             <label className="text-sm font-black italic">معرف التطبيق (App ID)</label>
                             <input type="text" defaultValue="774839201" className="w-full px-6 py-4 bg-muted/50 border border-border rounded-2xl outline-none" />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 pt-4">
                        <button className="flex-1 bg-blue-600/5 text-blue-600 px-6 py-4 rounded-2xl font-black italic text-sm hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-3">
                            <RotateCcw className="w-4 h-4" />
                            تجديد التوكن تلقائياً
                        </button>
                        <button className="flex-1 bg-muted px-6 py-4 rounded-2xl font-black italic text-sm hover:bg-muted/80 transition-all flex items-center justify-center gap-3">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            اختبار الاتصال
                        </button>
                    </div>
                </div>
            </div>

            <div className="glass-morphism p-10 rounded-[3rem] space-y-8">
                 <div className="flex items-center gap-3 text-right">
                    <div className="w-12 h-12 bg-purple-600/10 rounded-2xl flex items-center justify-center text-purple-600">
                        <Globe className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black italic">إعدادات Webhook</h3>
                        <p className="text-xs text-muted-foreground font-black italic uppercase tracking-wider">Real-time Data Sync</p>
                    </div>
                 </div>

                 <div className="space-y-6 pt-4">
                    <div className="space-y-2 text-right">
                        <label className="text-sm font-black italic">رابط الاسترداد (Callback URL)</label>
                        <div className="flex gap-2">
                             <input type="text" readOnly defaultValue="https://api.fb-bot.sa/webhooks/fb" className="flex-1 px-6 py-4 bg-zinc-100 dark:bg-zinc-900 border border-border rounded-2xl italic font-mono text-xs opacity-70" />
                             <button className="p-4 bg-muted rounded-2xl hover:bg-muted/80 transition-all font-black text-xs uppercase italic">Copy</button>
                        </div>
                    </div>

                    <div className="bg-orange-500/5 border border-dashed border-orange-500/20 p-6 rounded-[2.5rem] flex gap-4">
                         <AlertTriangle className="w-8 h-8 text-orange-500 shrink-0" />
                         <div className="space-y-1 text-right">
                             <p className="font-bold text-sm text-orange-600">تنبيه أمني هام</p>
                             <p className="text-xs text-muted-foreground font-medium leading-relaxed">تأكد من مطابقة `Verify Token` في لوحة مطوري فيسبوك مع القيمة المشفرة في ملف البيئة الخاص بك لتجنب فشل الاستلام.</p>
                         </div>
                    </div>
                 </div>
            </div>
        </div>

        {/* System Health Column */}
        <div className="space-y-8">
            <div className="glass-morphism p-10 rounded-[3rem] space-y-8 border-green-500/20">
                <div className="flex items-center gap-3 text-right">
                    <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500">
                        <Server className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black italic">صحة النظام</h3>
                </div>

                <div className="space-y-6 pt-4">
                    {[
                        { label: "حالة السيرفر", status: "يعمل", icon: Activity, color: "text-green-500" },
                        { label: "Redis Cache", status: "متصل", icon: Zap, color: "text-blue-500" },
                        { label: "Facebook API", status: "مستقر", icon: Facebook, color: "text-blue-600" },
                        { label: "Database", status: "99.9%", icon: Shield, color: "text-purple-500" }
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between bg-muted/30 p-4 rounded-2xl">
                             <div className="flex items-center gap-3">
                                 <item.icon className={cn("w-5 h-5", item.color)} />
                                 <span className="font-bold text-sm">{item.label}</span>
                             </div>
                             <span className={cn("text-xs font-black italic uppercase", item.color)}>{item.status}</span>
                        </div>
                    ))}
                </div>

                <div className="pt-6">
                    <div className="bg-background/80 p-6 rounded-[2rem] border text-center space-y-4">
                         <div className="flex flex-col gap-1">
                             <span className="text-xs text-muted-foreground font-bold">آخر فحص فني</span>
                             <span className="text-sm font-black">قبل 5 دقائق</span>
                         </div>
                         <button className="w-full py-3 bg-muted hover:bg-primary/10 hover:text-primary rounded-xl text-xs font-black transition-all">
                             بدء فحص شامل الآن
                         </button>
                    </div>
                </div>
            </div>

            <div className="bg-zinc-950 dark:bg-zinc-900 p-8 rounded-[3rem] text-white space-y-6 relative overflow-hidden shadow-2xl">
                 <div className="absolute bottom-0 left-0 p-8 opacity-10">
                     <Shield className="w-24 h-24" />
                 </div>
                 <h4 className="text-xl font-black italic relative z-10 text-right">أمان المسؤول</h4>
                 <div className="space-y-4 relative z-10 text-right">
                      <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10">
                           <span className="text-xs font-bold opacity-80">التحقق بخطوتين (2FA)</span>
                           <div className="w-10 h-5 bg-white/20 rounded-full relative p-0.5">
                                <div className="w-4 h-4 bg-white rounded-full ml-auto shadow-xl" />
                           </div>
                      </div>
                      <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10 opacity-50">
                           <span className="text-xs font-bold opacity-80">تشفير القواعد المخصص</span>
                           <Lock className="w-4 h-4" />
                      </div>
                 </div>
                 <button className="w-full py-4 bg-white text-black rounded-2xl font-black italic uppercase text-xs hover:bg-zinc-200 transition-all relative z-10">
                     إدارة جلسات الدخول
                 </button>
            </div>
        </div>
      </div>
    </div>
  );
}
