"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Bell, Search, User, Moon, Sun } from "lucide-react";
import { useState } from "react";

export function Header() {
  const user = useAuthStore((state) => state.user);
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="h-20 glass-morphism border-b border-border px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-6 w-1/3">
        <div className="relative w-full max-w-sm group">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="البحث عن سجل، قالب، أو مستخدم..."
            className="w-full pr-10 pl-4 py-2.5 bg-muted/50 border border-transparent rounded-xl focus:bg-background focus:border-primary/30 outline-none transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-muted transition-colors relative text-muted-foreground">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
        </button>

        <div className="h-8 w-[1px] bg-border mx-2" />

        <div className="flex items-center gap-3 pr-2">
          <div className="flex flex-col text-right">
            <span className="text-sm font-black">{user?.name || "المستخدِم"}</span>
            <span className="text-[10px] text-muted-foreground font-bold">{user?.role === 'admin' ? 'مسؤول النظام' : 'مشاهد'}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
}
