import axios from "axios";
let addPricription = "http://localhost:8080/createpricription";
let showPrescriptionbyId = "http://localhost:8080/getprescription";
let showAllPerscription = "http://localhost:8080/getAllprescription";
class CheckupService {
  showPrescriptionByID(id) {
    return axios.get(`${showPrescriptionbyId}/${id}`);
  }

  CreatePrescription(Checkup) {
    return axios.post(addPricription, Checkup);
  }

  ShowAllPerscription() {
    return axios.get(showAllPerscription);
  }
}
export default new CheckupService();
