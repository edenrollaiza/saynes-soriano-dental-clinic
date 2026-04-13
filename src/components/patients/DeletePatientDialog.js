import Modal from '../common/Modal';
import Button from '../common/Button';

export default function DeletePatientDialog({ isOpen, onClose, onConfirm, item }) {
  if (!item) return null;

  return (
    <Modal isOpen={isOpen} title="Delete Patient" onClose={onClose}>
      <p className="text-sm text-stone-700">
        Are you sure you want to delete <strong>{item.fullName}</strong>?
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <Button onClick={onClose} className="border border-stone-300 bg-white text-stone-700">
          Cancel
        </Button>
        <Button onClick={onConfirm} className="bg-red-600 text-white">
          Delete
        </Button>
      </div>
    </Modal>
  );
}