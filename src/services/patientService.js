import { patientsData } from '../data/patientsData';

let patients = [...patientsData];

const patientService = {
  getAll() {
    return patients;
  },

  create(data) {
    const item = {
      id: Date.now(),
      ...data,
    };
    patients = [item, ...patients];
    return item;
  },

  update(id, data) {
    patients = patients.map((item) =>
      item.id === id ? { ...item, ...data } : item
    );
    return patients.find((item) => item.id === id);
  },

  remove(id) {
    patients = patients.filter((item) => item.id !== id);
    return true;
  },
};

export default patientService;