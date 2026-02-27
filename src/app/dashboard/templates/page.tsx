"use client";

import { useState } from "react";
import { 
  Plus, 
  Search, 
  MessageSquare, 
  Zap, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Copy,
  Layout,
  Filter,
  X,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useTemplateStore } from "@/store/useTemplateStore";

export default function TemplatesPage() {
  const { templates, addTemplate, deleteTemplate, toggleTemplateStatus } = useTemplateStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Template State
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState<'comment' | 'inbox'>('comment');
  const [newContent, setNewContent] = useState("");
  const [newKeyword, setNewKeyword] = useState("");

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.name.includes(searchTerm) || (t.keyword && t.keyword.includes(searchTerm));
    const matchesTab = activeTab === "all" || (activeTab === "comment" && t.type === "comment") || (activeTab === "inbox" && t.type === "inbox");
    return matchesSearch && matchesTab;
  });

  const handleAddTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newContent) {
        toast.error("يرجى ملء كافة الحقول المطلوبة");
        return;
    }
    addTemplate({
        name: newName,
        type: newType,
        content: newContent,
        keyword: newKeyword || null,
        isActive: true
    });
    toast.success("تمت إضافة القالب الجديد بنجاح");
    setIsModalOpen(false);
    setNewName("");
    setNewContent("");
    setNewKeyword("");
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gradient">إدارة القوالب</h1>
          <p className="text-muted-foreground font-medium mt-1">قم بإنشاء وتعديل القوالب الخاصة بالردود التلقائية.</p>
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
        >
          <Plus className="w-5 h-5" />
          <span>قالب جديد</span>
        </button>
      </div>

      <div className="glass-morphism p-4 rounded-3xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex bg-muted/50 p-1.5 rounded-2xl w-full md:w-auto">
          {[
            { id: "all", label: "الكل" },
            { id: "comment", label: "ردود التعليقات" },
            { id: "inbox", label: "رسائل خاصة" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-2 rounded-xl text-xs font-black transition-all",
                activeTab === tab.id ? "bg-white dark:bg-black shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80 group">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="البحث في القوالب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 bg-background border border-border rounded-xl focus:border-primary/50 outline-none transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="glass-morphism p-6 rounded-3xl space-y-4 hover:border-primary/30 transition-all group overflow-hidden relative">
            {!template.isActive && <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px] z-10" />}
            <div className="flex items-center justify-between relative z-20">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  template.type === 'comment' ? "bg-blue-500/10 text-blue-500" : "bg-purple-500/10 text-purple-500"
                )}>
                  {template.type === 'comment' ? <MessageSquare className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-black text-lg">{template.name}</h3>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-70">
                    {template.type === 'comment' ? "رد تعليق" : "رسالة خاصة"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                    onClick={() => {
                        toggleTemplateStatus(template.id);
                        toast.success(template.isActive ? "تم تعطيل القالب" : "تم تفعيل القالب");
                    }}
                    className={cn(
                        "w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center",
                        template.isActive ? "bg-green-500 border-green-500" : "bg-transparent border-muted-foreground/30"
                    )}
                >
                    {template.isActive && <Check className="w-3 h-3 text-white" />}
                </button>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-2xl border border-dashed border-border min-h-[80px] relative z-20">
              <p className="text-sm leading-relaxed">{template.content}</p>
            </div>

            <div className="flex items-center justify-between pt-2 relative z-20">
              <div className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground">
                <Layout className="w-3 h-3" />
                <span>الكلمة المفتاحية: </span>
                <span className="text-primary italic">{template.keyword || "لا يوجد (افتراضي)"}</span>
              </div>
              <div className="flex gap-2">
                 <button 
                  onClick={() => {
                    navigator.clipboard.writeText(template.content);
                    toast.success("تم نسخ محتوى القالب");
                  }}
                  className="p-2.5 bg-muted/50 hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2.5 bg-muted/50 hover:bg-primary/10 hover:text-primary rounded-xl transition-all">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                    onClick={() => {
                        deleteTemplate(template.id);
                        toast.success("تم حذف القالب بنجاح");
                    }}
                    className="p-2.5 bg-red-500/5 hover:bg-red-500 hover:text-white text-red-500 rounded-xl transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 glass-morphism rounded-3xl border-dashed">
          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
             <Filter className="w-8 h-8 text-muted-foreground/50" />
          </div>
          <h3 className="text-xl font-bold">لا توجد قوالب تطابق بحثك</h3>
          <p className="text-muted-foreground mt-1">حاول استخدام كلمات بحث أخرى أو تغيير الفلتر.</p>
        </div>
      )}

      {/* Add Template Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-card border border-border w-full max-w-xl rounded-[2.5rem] shadow-2xl p-10 space-y-8 animate-in zoom-in slide-in-from-bottom-5 duration-300 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-10 opacity-5 -mr-10 -mt-10">
                    <Plus className="w-32 h-32 text-primary" />
                </div>
                
                <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                            <Plus className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black italic">إضافة قالب جديد</h2>
                            <p className="text-xs text-muted-foreground font-black italic uppercase tracking-wider">Create Automated Response</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(false)}
                        className="p-2 hover:bg-muted rounded-xl transition-all"
                    >
                        <X className="w-6 h-6 text-muted-foreground" />
                    </button>
                </div>

                <form onSubmit={handleAddTemplate} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 text-right">
                            <label className="text-sm font-black italic">اسم القالب</label>
                            <input 
                                type="text" 
                                required
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                placeholder="مثلاً: رد الترحيب"
                                className="w-full px-6 py-4 bg-muted/30 border border-border rounded-2xl focus:border-primary/50 outline-none transition-all text-sm"
                            />
                        </div>
                        <div className="space-y-2 text-right">
                            <label className="text-sm font-black italic">نوع الرد</label>
                            <div className="flex bg-muted/30 p-1 rounded-2xl border border-border">
                                <button 
                                    type="button"
                                    onClick={() => setNewType('comment')}
                                    className={cn(
                                        "flex-1 py-3 rounded-xl text-[10px] font-black italic uppercase transition-all",
                                        newType === 'comment' ? "bg-white dark:bg-black shadow-sm text-primary" : "text-muted-foreground opacity-50"
                                    )}
                                >
                                    Comment
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => setNewType('inbox')}
                                    className={cn(
                                        "flex-1 py-3 rounded-xl text-[10px] font-black italic uppercase transition-all",
                                        newType === 'inbox' ? "bg-white dark:bg-black shadow-sm text-primary" : "text-muted-foreground opacity-50"
                                    )}
                                >
                                    Inbox
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 text-right">
                        <label className="text-sm font-black italic">محتوى الرد</label>
                        <textarea 
                            required
                            value={newContent}
                            onChange={(e) => setNewContent(e.target.value)}
                            placeholder="اكتب رسالة الرد هنا..."
                            className="w-full px-6 py-4 bg-muted/30 border border-border rounded-2xl focus:border-primary/50 outline-none transition-all text-sm min-h-[120px] resize-none"
                        />
                         <p className="text-[10px] text-muted-foreground font-medium">استخدم <span className="text-primary">{`{name}`}</span> لإضافة اسم المستخدم تلقائياً.</p>
                    </div>

                    <div className="space-y-2 text-right">
                        <label className="text-sm font-black italic">الكلمة المفتاحية (اختياري)</label>
                        <input 
                            type="text" 
                            value={newKeyword}
                            onChange={(e) => setNewKeyword(e.target.value)}
                            placeholder="مثلاً: تفاصيل، السعر، السلام"
                            className="w-full px-6 py-4 bg-muted/30 border border-border rounded-2xl focus:border-primary/50 outline-none transition-all text-sm"
                        />
                    </div>

                    <div className="pt-4">
                        <button 
                            type="submit"
                            className="w-full py-5 bg-primary text-primary-foreground rounded-[1.5rem] font-black italic shadow-xl shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                            حفظ وتفعيل القالب
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
}
