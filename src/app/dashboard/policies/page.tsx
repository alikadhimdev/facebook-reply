"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  Clock, 
  UserX, 
  MessageSquare, 
  Save, 
  RefreshCcw,
  AlertTriangle,
  Zap,
  Lock
} from "lucide-react";
import toast from "react-hot-toast";

export default function PoliciesPage() {
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("تم حفظ إعدادات السياسة بنجاح");
    }, 1000);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gradient">سياسات الردود</h1>
          <p className="text-muted-foreground font-medium mt-1">إعداد حدود الاستخدام، حماية السبام، وسياسات التفاعل.</p>
        </div>
        <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-muted px-6 py-3 rounded-2xl font-bold hover:bg-muted/80 transition-all">
                 <RefreshCcw className="w-5 h-5" />
                 <span>استعادة الافتراضي</span>
            </button>
            <button 
                onClick={handleSave}
                disabled={loading}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20 disabled:opacity-70"
            >
                {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                <span>حفظ التغييرات</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Rate Limits */}
        <div className="glass-morphism p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">حدود معدل الردود (Rate Limits)</h3>
          </div>
          
          <div className="space-y-6 pt-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-black">أقصى عدد ردود في الدقيقة</label>
                <span className="text-primary font-black">60</span>
              </div>
              <input type="range" className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
              <p className="text-[10px] text-muted-foreground">يحدد هذا الخيار كمية الردود التي يمكن للبوت إرسالها في الدقيقة الواحدة عالمياً.</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-black">أقصى عدد رسائل للمستخدم في اليوم</label>
                <span className="text-primary font-black">5</span>
              </div>
              <input type="range" min="1" max="20" className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
              <p className="text-[10px] text-muted-foreground">لحماية المستخدمين من الإزعاج، سيتم التوقف عن مراسلة المستخدم بعد الوصول لهذا الحد.</p>
            </div>

            <div className="space-y-3">
               <div className="flex justify-between items-center">
                 <label className="text-sm font-black">مدة التبريد (Cooldown) بالثواني</label>
                 <input type="number" defaultValue={30} className="w-20 px-3 py-1.5 bg-background border rounded-xl text-center font-bold outline-none border-primary/20" />
               </div>
               <p className="text-[10px] text-muted-foreground">الفترة الزمنية الفاصلة بين كل رد وآخر لنفس المستخدم.</p>
            </div>
          </div>
        </div>

        {/* Protection & Security */}
        <div className="glass-morphism p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">الحماية والأمان</h3>
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between bg-muted/50 p-4 rounded-2xl border">
                <div className="flex flex-col gap-1">
                    <span className="font-bold text-sm">حماية السبام (Spam Protection)</span>
                    <p className="text-[10px] text-muted-foreground">تجاهل المستخدمين الذين يرسلون تعليقات مكررة بسرعة.</p>
                </div>
                <div className="w-12 h-6 bg-green-500 rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full mr-auto" />
                </div>
            </div>

            <div className="flex items-center justify-between bg-muted/50 p-4 rounded-2xl border">
                <div className="flex flex-col gap-1">
                    <span className="font-bold text-sm">التحقق من الكلمات النابية</span>
                    <p className="text-[10px] text-muted-foreground">عدم الرد على التعليقات التي تحتوي على كلمات محظورة.</p>
                </div>
                <div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full mr-auto" />
                </div>
            </div>

            <div className="flex items-center justify-between bg-muted/50 p-4 rounded-2xl border opacity-60">
                <div className="flex flex-col gap-1">
                    <span className="font-bold text-sm">كشف الذكاء الاصطناعي (AI Detection)</span>
                    <p className="text-[10px] text-muted-foreground">تجاهل الحسابات التي يشتبه بأنها بوتات أخرى.</p>
                </div>
                <div className="w-12 h-6 bg-zinc-400 rounded-full relative p-1 cursor-not-allowed">
                    <div className="w-4 h-4 bg-white rounded-full" />
                </div>
            </div>
          </div>
        </div>

        {/* Maintenance Mode */}
        <div className="lg:col-span-2 glass-morphism p-8 border-red-500/20 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 transform rotate-12 opacity-5">
                <AlertTriangle className="w-32 h-32 text-red-500" />
            </div>
            <div className="space-y-2 relative z-10">
                <div className="flex items-center gap-2 text-red-500">
                    <AlertTriangle className="w-5 h-5" />
                    <h3 className="text-xl font-black italic">وضع الصيانة الطارئ</h3>
                </div>
                <p className="text-sm text-muted-foreground max-w-2xl font-medium">عند تفعيل هذا الوضع، سيتم إيقاف كافة العمليات والتفاعلات فوراً. استخدم هذا الخيار فقط في حالات الطوارئ أو تحديثات النظام الكبرى.</p>
            </div>
            <button className="bg-red-500 text-white px-10 py-4 rounded-2xl font-black italic uppercase shadow-xl shadow-red-500/30 hover:bg-red-600 transition-all relative z-10">
                تفعيل وضع التوقف
            </button>
        </div>
      </div>
    </div>
  );
}
