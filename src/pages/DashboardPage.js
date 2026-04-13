export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold text-stone-900">Dashboard</h1>
        <p className="mt-2 text-stone-600">Overview of your clinic today</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Patients', value: '1,248' },
          { label: "Today's Appointments", value: '8' },
          { label: 'Revenue Today', value: '₱24,500' },
          { label: 'Pending Treatments', value: '15' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="text-sm text-stone-600">{item.label}</div>
            <div className="mt-3 text-3xl font-semibold text-stone-900">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}