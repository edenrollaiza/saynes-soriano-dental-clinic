import Card from '../common/Card';
import Table from '../common/Table';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'contact', label: 'Contact Number' },
  { key: 'lastVisit', label: 'Last Visit' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' },
];

export default function PatientsTable({ items, onView, onEdit, onDelete }) {
  return (
    <Card>
      <Table columns={columns}>
        {items.map((item) => (
          <tr key={item.id} className="border-b border-stone-200 last:border-b-0">
            <td className="px-5 py-4 font-medium text-stone-900">{item.fullName}</td>
            <td className="px-5 py-4">{item.contactNumber}</td>
            <td className="px-5 py-4">{item.lastVisit}</td>
            <td className="px-5 py-4">{item.status}</td>
            <td className="px-5 py-4">
              <div className="flex gap-2">
                <button onClick={() => onView(item)} className="rounded border px-3 py-1 text-xs">View</button>
                <button onClick={() => onEdit(item)} className="rounded border border-amber-500 px-3 py-1 text-xs text-amber-700">Edit</button>
                <button onClick={() => onDelete(item)} className="rounded border border-red-500 px-3 py-1 text-xs text-red-600">Delete</button>
              </div>
            </td>
          </tr>
        ))}
      </Table>
    </Card>
  );
}