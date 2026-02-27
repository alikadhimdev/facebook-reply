"use client";

import { useState } from "react";
import { 
  Users, 
  Search, 
  Ban, 
  History, 
  MoreVertical, 
  UserPlus, 
  Info,
  CheckCircle2,
  XCircle,
  Clock,
  Trash2,
  RotateCcw
} from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useUserStore } from "@/store/useUserStore";

export default function UsersPage() {
  const { users, toggleUserStatus, deleteUser } = useUserStore();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter(u => u.name.includes(searchTerm) || u.id.includes(searchTerm));

  const handleToggleStatus = (id: string, currentStatus: string, name: string) => {
    toggleUserStatus(id);
    if (currentStatus === 'active') {
        toast.error(`تم حظر المستخدم ${name}`);
    } else {
        toast.success(`تم إلغاء حظر المستخدم ${name}`);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gradient">إدارة المتفاعلين</h1>
          <p className="text-muted-foreground font-medium mt-1">عرض تاريخ التفاعلات، حظر المستخدمين، وتخصيص حدود الردود.</p>
        </div>
        <div className="relative w-full md:w-80 group">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="البحث باسم المستخدم أو المعرف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-3 bg-card border border-border rounded-2xl focus:border-primary/50 outline-none transition-all text-sm shadow-sm"
          />
        </div>
      </div>

      <div className="glass-morphism rounded-3xl overflow-hidden border">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-muted/50 border-b">
                <th className="px-6 py-4 text-xs font-black uppercase text-muted-foreground">المستخدم</th>
                <th className="px-6 py-4 text-xs font-black uppercase text-muted-foreground">معرف الحساب (ID)</th>
                <th className="px-6 py-4 text-xs font-black uppercase text-muted-foreground text-center">التفاعلات</th>
                <th className="px-6 py-4 text-xs font-black uppercase text-muted-foreground">آخر ظهور</th>
                <th className="px-6 py-4 text-xs font-black uppercase text-muted-foreground">الحالة</th>
                <th className="px-6 py-4 text-xs font-black uppercase text-muted-foreground text-left">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredUsers.map((user) => (
                <tr key={user.id} className={cn(
                    "hover:bg-muted/30 transition-colors group",
                    user.status === 'blocked' && "opacity-60 grayscale-[0.5]"
                )}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.name[0]}
                      </div>
                      <span className="font-bold text-sm">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded-md">{user.id}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-black">{user.interactions}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold italic">
                        <Clock className="w-3 h-3" />
                        {user.lastInteraction}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black italic uppercase",
                      user.status === 'active' ? "bg-green-100 text-green-600 dark:bg-green-500/10" : "bg-red-100 text-red-600 dark:bg-red-500/10"
                    )}>
                      {user.status === 'active' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          نشط
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3" />
                          محظور
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-left">
                    <div className="flex items-center justify-end gap-2 relative z-20">
                        <button 
                            onClick={() => toast.success("عرض السجل لـ " + user.name)}
                            className="p-2 hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                            title="عرض السجل"
                        >
                            <History className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={() => handleToggleStatus(user.id, user.status, user.name)}
                            className={cn(
                                "p-2 rounded-xl transition-all",
                                user.status === 'active' ? "hover:bg-red-500/10 hover:text-red-500" : "hover:bg-green-500/10 hover:text-green-500 text-green-500"
                            )}
                            title={user.status === 'active' ? "حظر" : "إلغاء الحظر"}
                        >
                            {user.status === 'active' ? <Ban className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
                        </button>
                        <button 
                            onClick={() => {
                                deleteUser(user.id);
                                toast.success(`تم حذف بيانات المستخدم ${user.name}`);
                            }}
                            className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all"
                            title="حذف نهائي"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded-xl transition-all">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-morphism p-6 rounded-3xl border-dashed flex flex-col items-center justify-center text-center gap-2 group cursor-pointer hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                   <UserPlus className="w-6 h-6" />
              </div>
              <h4 className="font-bold">إضافة مستخدم استثنائي</h4>
              <p className="text-xs text-muted-foreground font-medium">تحديد مستخدم بقواعد ردود مخصصة.</p>
          </div>
          <div className="glass-morphism p-6 rounded-3xl border-dashed flex flex-col items-center justify-center text-center gap-2 group cursor-pointer hover:border-red-500/50 transition-all">
              <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center group-hover:bg-red-500/10 group-hover:text-red-500 transition-all">
                   <Ban className="w-6 h-6" />
              </div>
              <h4 className="font-bold">قائمة الحظر الشاملة</h4>
              <p className="text-xs text-muted-foreground font-medium">إدارة الحسابات المحظورة يدوياً.</p>
          </div>
          <div className="glass-morphism p-6 rounded-3xl border-dashed flex flex-col items-center justify-center text-center gap-2 group cursor-pointer hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center group-hover:bg-blue-500/10 group-hover:text-blue-500 transition-all">
                   <Info className="w-6 h-6" />
              </div>
              <h4 className="font-bold">تحليل سلوك الجمهور</h4>
              <p className="text-xs text-muted-foreground font-medium">رؤى حول أكثر المستخدمين تفاعلاً.</p>
          </div>
      </div>
    </div>
  );
}
