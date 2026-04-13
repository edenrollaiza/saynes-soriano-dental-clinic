import Button from '../common/Button';

export default function PatientsToolbar({ onAdd }) {
  return (
    <div className="flex justify-end">
      <Button onClick={onAdd} className="bg-[#C9A24A] text-white">
        Add Patient
      </Button>
    </div>
  );
}