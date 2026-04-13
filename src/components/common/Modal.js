export default function Modal({ isOpen, title, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-stone-900">{title}</h2>
          <button onClick={onClose} className="text-sm text-stone-500">Close</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}