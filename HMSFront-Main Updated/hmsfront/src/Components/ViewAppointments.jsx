// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import AppointmentService from "../AppointmentService";

// const ViewAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const doctorId = user?.doctor_id || user?.doctorId;

//     if (!doctorId) return;

//     AppointmentService.getAppointment().then((res) => {
//       const confirmed = (res.data || []).filter(
//         (a) =>
//           (a.doctor_id === doctorId || a.doctorId === doctorId) &&
//           a.status === "Confirmed",
//       );
//       setAppointments(confirmed);
//     });
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h4 className="text-primary mb-3">Confirmed Appointments</h4>

//       <table className="table table-bordered text-center">
//         <thead className="table-dark">
//           <tr>
//             <th>ID</th>
//             <th>Patient</th>
//             <th>Date</th>
//             <th>Time</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {appointments.length === 0 ? (
//             <tr>
//               <td colSpan="5">No confirmed appointments</td>
//             </tr>
//           ) : (
//             appointments.map((a) => (
//               <tr key={a.appointment_id || a.appointmentId}>
//                 <td>{a.appointment_id || a.appointmentId}</td>
//                 <td>{a.patient_name || a.patientName}</td>
//                 <td>{a.appointment_date || a.appointmentDate}</td>
//                 <td>{a.time}</td>
//                 <td>
//                   <button
//                     className="btn btn-sm btn-success"
//                     onClick={() =>
//                       navigate("/doctor/write-prescription", {
//                         state: {
//                           appointment_id: a.appointment_id || a.appointmentId,
//                           patient_id: a.patient_id || a.patientId,
//                           patient_name: a.patient_name || a.patientName,
//                         },
//                       })
//                     }
//                   >
//                     Check Patient
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ViewAppointments;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentService from "../AppointmentService";

const ViewAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const doctorId = user?.doctor_id || user?.doctorId;

    if (!doctorId) return;

    AppointmentService.getAppointment().then((res) => {
      const confirmed = (res.data || []).filter(
        (a) =>
          (a.doctor_id === doctorId || a.doctorId === doctorId) &&
          a.status === "Confirmed",
      );
      setAppointments(confirmed);
    });
  }, []);

  return (
    <div className="container mt-4">
      <h4 className="text-primary mb-3">Confirmed Appointments</h4>

      <table className="table table-bordered text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan="5">No confirmed appointments</td>
            </tr>
          ) : (
            appointments.map((a, index) => (
              <tr key={a.appointment_id || a.appointmentId || index}>
                <td>{a.appointment_id || a.appointmentId}</td>
                <td>{a.patient_name || a.patientName}</td>
                <td>{a.appointment_date || a.appointmentDate}</td>
                <td>{a.time}</td>
                <td>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() =>
                      navigate("/doctor/write-prescription", {
                        state: {
                          appointment_id: a.appointment_id || a.appointmentId,
                          patient_id: a.patient_id || a.patientId,
                          patient_name: a.patient_name || a.patientName,
                        },
                      })
                    }
                  >
                    Check Patient
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ViewAppointments;
