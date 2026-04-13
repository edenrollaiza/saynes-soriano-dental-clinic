import { useEffect, useState } from 'react';
import patientService from '../services/patientService';
import PatientsToolbar from '../components/patients/PatientsToolbar';
import PatientsTable from '../components/patients/PatientsTable';
import PatientFormModal from '../components/patients/PatientFormModal';
import PatientDetailsModal from '../components/patients/PatientDetailsModal';
import DeletePatientDialog from '../components/patients/DeletePatientDialog';

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    setPatients(patientService.getAll());
  }, []);

  const refresh = () => {
    setPatients([...patientService.getAll()]);
  };

  const handleSave = (formData) => {
    if (selectedItem) {
      patientService.update(selectedItem.id, formData);
    } else {
      patientService.create(formData);
    }
    refresh();
  };

  const handleDeleteConfirm = () => {
    patientService.remove(selectedItem.id);
    refresh();
    setDeleteOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold text-stone-900">Patients</h1>
        <p className="mt-2 text-stone-600">Manage your patient records</p>
      </div>

      <PatientsToolbar
        onAdd={() => {
          setSelectedItem(null);
          setFormOpen(true);
        }}
      />

      <PatientsTable
        items={patients}
        onView={(item) => {
          setSelectedItem(item);
          setDetailsOpen(true);
        }}
        onEdit={(item) => {
          setSelectedItem(item);
          setFormOpen(true);
        }}
        onDelete={(item) => {
          setSelectedItem(item);
          setDeleteOpen(true);
        }}
      />

      <PatientFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        selectedItem={selectedItem}
      />

      <PatientDetailsModal
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        item={selectedItem}
      />

      <DeletePatientDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        item={selectedItem}
      />
    </div>
  );
}