import axios from "axios";

let addp = "http://localhost:8080/createPatients";
let showp = "http://localhost:8080/getAllPatients";
let searchpatients = "http://localhost:8080/searchpatientsByName";
let deletepatients = "http://localhost:8080/deleteById";
let updatepatients = "http://localhost:8080/update";
let AddMedicaleCertificate = "http://localhost:8080/CreateMediCerti";
let ViewAllCertificates = "http://localhost:8080/ViewCertificates";
class PatientsService {
  getPatients() {
    return axios.get(showp);
  }

  getCertificate() {
    return axios.get(ViewAllCertificates);
  }

  CreateCertificate(Certificate) {
    return axios.post(AddMedicaleCertificate, Certificate);
  }
  CreatePatients(Patient) {
    return axios.post(addp, Patient);
  }

  SearchPatients(name) {
    return axios.get(`${searchpatients}/${name}`);
  }

  deletepatients(id) {
    return axios.get(`${deletepatients}/${id}`);
  }

  updatePatient(id, updateData) {
    return axios.put(`${updatepatients}/${id}`, updateData);
  }
}
export default new PatientsService();
