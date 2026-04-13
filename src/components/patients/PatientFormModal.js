import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';

const initialForm = {
  fullName: '',
  contactNumber: '',
  address: '',
  lastVisit: '',
  status: 'Active',
  notes: '',
};

export default function PatientFormModal({ isOpen, onClose, onSave, selectedItem }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    setForm(selectedItem || initialForm);
  }, [selectedItem, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} title={selectedItem ? 'Edit Patient' : 'Add Patient'} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <Input label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} />
        <Input label="Contact Number" name="contactNumber" value={form.contactNumber} onChange={handleChange} />
        <Input label="Address" name="address" value={form.address} onChange={handleChange} />
        <Input label="Last Visit" name="lastVisit" value={form.lastVisit} onChange={handleChange} />
        <Input label="Status" name="status" value={form.status} onChange={handleChange} />
        <Input label="Notes" name="notes" value={form.notes} onChange={handleChange} />

        <div className="mt-6 flex justify-end gap-3">
          <Button onClick={onClose} className="border border-stone-300 bg-white text-stone-700">
            Cancel
          </Button>
          <Button type="submit" className="bg-[#C9A24A] text-white">
            Save Patient
          </Button>
        </div>
      </form>
    </Modal>
  );
}