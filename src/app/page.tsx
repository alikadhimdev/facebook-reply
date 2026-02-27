"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import Link from "next/link";

export default function Home() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-background relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-500/10 rounded-full blur-[150px]" />

      <div className="z-10 max-w-5xl w-full items-center justify-between font-sans text-sm flex flex-col gap-10 text-center animate-in fade-in zoom-in duration-700">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-[10px] font-black italic uppercase tracking-widest text-primary">نظام إدارة متكامل</span>
        </div>
        <h1 className="text-7xl font-black text-gradient tracking-tighter leading-[1.1]">
          لوحة تحكم بوت فيسبوك <br /> <span className="text-foreground italic">الذكي والمتطور</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
          أتمتة كاملة للردود والتعليقات، إحصائيات دقيقة، وحماية متطورة من السبام. اجعل تفاعلك مع جمهورك أسرع بـ 10 أضعاف.
        </p>
        <div className="flex gap-6 pt-4">
          <Link href="/login" className="px-10 py-4 bg-primary text-primary-foreground rounded-2xl font-black italic shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all text-lg">
            دخول المسؤول
          </Link>
          <button className="px-10 py-4 bg-card border border-border text-foreground rounded-2xl font-black italic hover:bg-muted transition-all text-lg">
            عرض الديمو
          </button>
        </div>
      </div>
      
      <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-6xl z-10">
        {[
          { title: "الردود التلقائية", desc: "إدارة قوالب الردود للتعليقات والرسائل الخاصة بذكاء اصطناعي مدمج." },
          { title: "إحصائيات مباشرة", desc: "متابعة أداء البوت وتحليل التفاعلات لحظة بلحظة بدقة متناهية." },
          { title: "إعدادات متقدمة", desc: "التحكم في سياسات الرد، حدود الاستخدام، وحماية السبام بضغطة زر." }
        ].map((item, i) => (
          <div key={i} className="glass-morphism p-10 rounded-[2.5rem] flex flex-col gap-4 text-right hover:scale-[1.02] transition-all duration-300 border-white/20 dark:border-white/5">
            <h3 className="text-2xl font-black text-primary italic">{item.title}</h3>
            <p className="text-muted-foreground font-medium text-sm leading-6 italic">{item.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
