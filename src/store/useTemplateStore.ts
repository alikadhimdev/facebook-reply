import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Template {
  id: string;
  name: string;
  type: 'comment' | 'inbox';
  content: string;
  keyword: string | null;
  isActive: boolean;
}

interface TemplateState {
  templates: Template[];
  addTemplate: (template: Omit<Template, 'id'>) => void;
  updateTemplate: (id: string, template: Partial<Template>) => void;
  deleteTemplate: (id: string) => void;
  toggleTemplateStatus: (id: string) => void;
}

const initialTemplates: Template[] = [
  { id: '1', name: "ترحيب بالمتفاعلين", type: "comment", content: "أهلاً بك {name}! شكراً لتفاعلك معنا.", keyword: "أهلاً", isActive: true },
  { id: '2', name: "رد خاص للمهتمين", type: "inbox", content: "تم إرسال كافة التفاصيل في رسالة خاصة. يرجى مراجعة البريد الوارد.", keyword: "تفاصيل", isActive: true },
  { id: '3', name: "اعتذار عن التأخير", type: "comment", content: "نعتذر عن التأخير في الرد، سنقوم بالتواصل معك قريباً.", keyword: null, isActive: false },
  { id: '4', name: "تحويل للواتساب", type: "inbox", content: "يمكنك التواصل معنا مباشرة عبر واتساب: {link}", keyword: "واتساب", isActive: true },
];

export const useTemplateStore = create<TemplateState>()(
  persist(
    (set) => ({
      templates: initialTemplates,
      addTemplate: (template) => set((state) => ({
        templates: [
          ...state.templates,
          { ...template, id: Math.random().toString(36).substring(7) }
        ]
      })),
      updateTemplate: (id, updatedFields) => set((state) => ({
        templates: state.templates.map((t) => t.id === id ? { ...t, ...updatedFields } : t)
      })),
      deleteTemplate: (id) => set((state) => ({
        templates: state.templates.filter((t) => t.id !== id)
      })),
      toggleTemplateStatus: (id) => set((state) => ({
        templates: state.templates.map((t) => 
          t.id === id ? { ...t, isActive: !t.isActive } : t
        )
      })),
    }),
    {
      name: 'template-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
