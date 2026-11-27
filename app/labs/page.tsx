import OhmLab from "@/components/OhmLab";
import LeChatelierLab from "@/components/LeChatelierLab";
import KcLab from "@/components/KcLab";

export default function LabsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1">🧪 المعامل والتجارب التفاعلية</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">تجارب فيزيا وكيميا بإيدك — غيّر المتغيرات وشوف النتيجة فورًا</p>
      <div className="space-y-5">
        <OhmLab />
        <LeChatelierLab />
        <KcLab />
        <div className="card p-5 text-center text-[var(--text-dim)] text-sm">
          🚧 تجارب أكتر جاية: التوالي والتوازي، المجال المغناطيسي حول سلك، وتحليل الكاتيونات
        </div>
      </div>
    </div>
  );
}
