export default function Input({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
}) {
  return (
    <div className="mb-4">
      {label ? <label className="mb-2 block text-sm font-medium text-stone-700">{label}</label> : null}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-[#C9A24A]"
      />
    </div>
  );
}