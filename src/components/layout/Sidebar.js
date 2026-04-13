import { NavLink } from 'react-router-dom';

const items = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/patients', label: 'Patients' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/billing', label: 'Billing' },
  { to: '/settings', label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-56 border-r border-stone-200 bg-white">
      <div className="border-b border-stone-200 p-6 text-center">
        <h2 className="text-lg font-semibold text-[#C9A24A]">Saynes-Soriano</h2>
        <p className="text-sm text-stone-500">Dental Clinic</p>
      </div>

      <nav className="space-y-1 p-3">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3 text-sm font-medium ${
                isActive
                  ? 'bg-[#C9A24A] text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}