import { CLINIC_NAME } from '../../utils/constants';

export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
      <h2 className="text-2xl font-medium text-stone-900">{CLINIC_NAME}</h2>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A24A] text-sm font-semibold text-white">
          SS
        </div>
        <span className="text-sm font-medium text-stone-800">Admin</span>
      </div>
    </header>
  );
}