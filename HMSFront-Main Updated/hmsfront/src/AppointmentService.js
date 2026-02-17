// BOOK APPOINTMENT MODIFIED

// import axios from "axios";

// const BASE_URL = "http://localhost:8080";

// class AppointmentService {
//   CreateAppointment(data) {
//     return axios.post(`${BASE_URL}/createAppointment`, data, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//   }

//   getAppointment() {
//     return axios.get(`${BASE_URL}/getAllAppointments`);
//   }

//   updateAppointment(appointmentId, updateData) {
//     return axios.put(
//       `${BASE_URL}/updateAppointments/${appointmentId}`,
//       updateData,
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );
//   }
// }

// export default new AppointmentService();

//UPDATE APPOINTMENT MODIFIED CODE

import axios from "axios";

const BASE_URL = "http://localhost:8080";

class AppointmentService {
  getAppointment() {
    return axios.get(`${BASE_URL}/getAllAppointments`);
  }

  CreateAppointment(data) {
    return axios.post(`${BASE_URL}/createAppointment`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  updateAppointment(id, data) {
    return axios.put(`${BASE_URL}/updateAppointments/${id}`, {
      appointmentDate: data.appointmentDate,
      time: data.time,
      status: data.status,
    });
  }
}

export default new AppointmentService();
