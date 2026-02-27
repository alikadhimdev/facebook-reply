"use client";

import { useState } from "react";
import { 
  Terminal, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  RefreshCcw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  ExternalLink,
  ChevronDown,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

const mockLogs = [
  { id: 1, service: "Comment Manager", level: "success", message: "تم الرد تلقائياً على تعليق المستخدم 'أحمد علي'", time: "16:20:45", details: "Template: PR01, Response Time: 450ms" },
  { id: 2, service: "Webhook Listener", level: "error", message: "فشل التحقق من صحة التوقيع (Signature Mismatch)", time: "16:15:22", details: "Source IP: 157.240.x.x, Raw Payload: {...}" },
  { id: 3, service: "Rate Limiter", level: "warning", message: "اقتراب الوصول للحد الأقصى للطلبات بالدقيقة", time: "16:10:05", details: "Current: 58/60 RPM" },
  { id: 4, service: "Template Engine", level: "success", message: "معالجة قالب 'ترحيب' بنجاح", time: "16:05:30", details: "User Variables: {name: 'سارة'}" },
  { id: 5, service: "Messenger API", level: "success", message: "إرسال رسالة خاصة للمستخدم 'خالد عبيد'", time: "16:00:12", details: "Message ID: mid.xxx" },
  { id: 6, service: "Auth Service", level: "error", message: "فشل تجديد توقيع الوصول (Refresh Token Expired)", time: "15:55:00", details: "Error Code: AUTH_009" },
];

const LevelBadge = ({ level }: { level: string }) => {
  switch (level) {
    case 'success':
      return <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-black italic uppercase"><CheckCircle2 className="w-3 h-3" /> ناجح</div>;
    case 'error':
      return <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 text-red-500 text-[10px] font-black italic uppercase"><XCircle className="w-3 h-3" /> خطأ</div>;
    case 'warning':
      return <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-black italic uppercase"><AlertCircle className="w-3 h-3" /> تنبيه</div>;
    default:
      return null;
  }
};

export default function LogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedLog, setExpandedLog] = useState<number | null>(null);

  const filteredLogs = mockLogs.filter(l => l.message.includes(searchTerm) || l.service.includes(searchTerm));

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gradient">سجلات النظام (Logs)</h1>
          <p className="text-muted-foreground font-medium mt-1">عرض ومراقبة كافة العمليات والأخطاء التي يقوم بها النظام لحظة بلحظة.</p>
        </div>
        <div className="flex gap-3">
             <button 
                onClick={() => toast.success("تم تحديث السجلات")}
                className="p-3 bg-muted hover:bg-muted/80 rounded-2xl transition-all"
             >
                 <RefreshCcw className="w-5 h-5" />
             </button>
             <button className="flex items-center gap-2 bg-card border px-6 py-3 rounded-2xl font-bold hover:bg-muted transition-all shadow-sm">
                <Download className="w-5 h-5" />
                <span>تصدير السجل</span>
             </button>
             <button className="flex items-center gap-2 bg-red-500/5 text-red-500 px-6 py-3 rounded-2xl font-bold hover:bg-red-500 hover:text-white transition-all">
                <Trash2 className="w-5 h-5" />
                <span>مسح الكل</span>
             </button>
        </div>
      </div>

      <div className="glass-morphism p-4 rounded-3xl flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="البحث في الرسائل، الخدمات، أو أنواع الأخطاء..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-3 bg-background border border-border rounded-xl focus:border-primary/30 outline-none transition-all text-sm"
          />
        </div>
        <button className="flex items-center gap-2 bg-muted/50 px-6 py-3 rounded-xl text-xs font-black">
            <Filter className="w-4 h-4" />
            <span>فلترة حسب المستوى</span>
            <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      <div className="glass-morphism rounded-3xl overflow-hidden border">
          <div className="bg-muted/50 px-6 py-4 flex items-center gap-3 border-b">
              <Terminal className="w-5 h-5 text-primary" />
              <span className="text-sm font-black italic uppercase tracking-wider">Live Real-time Feed</span>
              <div className="flex items-center gap-1.5 px-2 px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[8px] font-black uppercase animate-pulse">
                   Active
              </div>
          </div>
          
          <div className="divide-y divide-border/50">
            {filteredLogs.map((log) => (
                <div key={log.id} className="group transition-all">
                    <div 
                        className={cn(
                            "px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-muted/30",
                            expandedLog === log.id && "bg-muted/30"
                        )}
                        onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
                    >
                        <div className="flex flex-col md:flex-row md:items-center gap-4 flex-1">
                            <div className="text-[11px] font-mono font-bold text-muted-foreground/60 w-20 shrink-0">
                                [{log.time}]
                            </div>
                            <div className="w-32 shrink-0">
                                <span className="text-xs font-black italic text-primary uppercase">{log.service}</span>
                            </div>
                            <LevelBadge level={log.level} />
                            <div className="flex-1">
                                <p className="text-sm font-bold text-foreground leading-snug">{log.message}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-end">
                            <button className={cn(
                                "p-2 rounded-xl transition-all rotate-0",
                                expandedLog === log.id && "rotate-180 bg-primary/10 text-primary"
                            )}>
                                <ChevronDown className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    
                    {expandedLog === log.id && (
                        <div className="px-14 pb-6 animate-in slide-in-from-top-2 duration-300">
                            <div className="bg-black/90 dark:bg-black/40 text-green-400 p-6 rounded-2xl font-mono text-xs leading-relaxed border border-white/5 space-y-4">
                                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                                    <span className="text-[10px] text-white/40 uppercase font-black">Raw Event Data</span>
                                    <ExternalLink className="w-3 h-3 opacity-40 hover:opacity-100 cursor-pointer" />
                                </div>
                                <div>
                                    {log.details.split(',').map((item, idx) => (
                                        <div key={idx} className="flex gap-2">
                                            <span className="text-blue-400 opacity-60">➤</span>
                                            {item.trim()}
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-2 text-[10px] text-white/20 italic">
                                    Trace ID: {Math.random().toString(36).substring(7).toUpperCase()}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}
          </div>

          {filteredLogs.length === 0 && (
              <div className="p-20 flex flex-col items-center justify-center text-center">
                  <Terminal className="w-12 h-12 text-muted-foreground/30 mb-4" />
                  <h3 className="text-lg font-bold">لا توجد سجلات حالياً</h3>
                  <p className="text-sm text-muted-foreground">تأكد من فلاتر البحث أو أن النظام يعمل بشكل صحيح.</p>
              </div>
          )}
      </div>

      <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-right">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Zap className="w-6 h-6" />
              </div>
              <div>
                  <h4 className="font-black italic">نظام التنبيهات المباشر</h4>
                  <p className="text-xs text-muted-foreground font-medium">يمكنك تفعيل التنبيهات المنبثقة للأخطاء الحرجة مباشرة في متصفحك.</p>
              </div>
          </div>
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-black italic shadow-lg shadow-primary/20 hover:scale-105 transition-all">
              تفعيل التنبيهات
          </button>
      </div>
    </div>
  );
}
