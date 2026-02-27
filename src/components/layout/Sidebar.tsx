"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  BarChart3, 
  History, 
  ShieldAlert, 
  Users,
  LogOut,
  Infinity,
  Power
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { useBotStore } from "@/store/useBotStore";

const menuItems = [
  { icon: LayoutDashboard, label: "الرئيسية", href: "/dashboard" },
  { icon: MessageSquare, label: "نظام الردود", href: "/dashboard/templates" },
  { icon: History, label: "السجلات", href: "/dashboard/logs" },
  { icon: Users, label: "المستخدمين", href: "/dashboard/users" },
  { icon: BarChart3, label: "الإحصائيات", href: "/dashboard/analytics" },
  { icon: ShieldAlert, label: "السياسات", href: "/dashboard/policies" },
  { icon: Settings, label: "الإعدادات", href: "/dashboard/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const isActiveBot = useBotStore((state) => state.isActive);

  return (
    <aside className="w-64 h-screen glass-morphism border-l border-border sticky top-0 flex flex-col p-6 z-20">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <Infinity className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-black text-gradient leading-none">فيسبوك بوت</h2>
          <p className="text-[10px] text-muted-foreground font-medium mt-1 uppercase tracking-wider">نظام الإدارة</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-transform group-hover:scale-110",
                isActive ? "text-white" : "text-muted-foreground group-hover:text-primary"
              )} />
              <span className="font-bold text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 mt-6 border-t border-border">
        <div className="px-4 py-4 rounded-xl glass-morphism mb-4 flex items-center justify-between">
            <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground font-bold">حالة البوت</span>
                <span className={cn(
                    "text-[10px] font-black italic",
                    isActiveBot ? "text-green-500" : "text-red-500"
                )}>
                    {isActiveBot ? "نشط الآن" : "متوقف" }
                </span>
            </div>
            <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500",
                isActiveBot ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
            )}>
                <Power className={cn("w-4 h-4", isActiveBot && "animate-pulse")} />
            </div>
        </div>
        
        <button 
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm">تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}
