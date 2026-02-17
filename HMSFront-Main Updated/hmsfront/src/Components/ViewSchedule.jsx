// import React, { useEffect, useState } from "react";
// import AppointmentService from "../AppointmentService";

// const ViewSchedule = () => {
//   const doctor = JSON.parse(localStorage.getItem("user"));
//   const doctorId = doctor?.doctor_id || doctor?.doctorId;

//   const [appointments, setAppointments] = useState([]);

//   useEffect(() => {
//     if (!doctorId) return;

//     AppointmentService.getAppointment().then((res) => {
//       const completed = (res.data || []).filter(
//         (a) =>
//           (a.doctor_id === doctorId || a.doctorId === doctorId) &&
//           a.status === "Completed",
//       );
//       setAppointments(completed);
//     });
//   }, [doctorId]);

//   return (
//     <div className="container mt-4">
//       <div className="card shadow">
//         <div className="card-header bg-success text-white">
//           Completed Appointments
//         </div>

//         <div className="card-body">
//           {appointments.length === 0 ? (
//             <div className="alert alert-info">No completed appointments</div>
//           ) : (
//             <table className="table table-hover text-center">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Patient</th>
//                   <th>Date</th>
//                   <th>Time</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {appointments.map((a, i) => (
//                   <tr key={i}>
//                     <td>{i + 1}</td>
//                     <td>{a.patient_name}</td>
//                     <td>{a.appointment_date}</td>
//                     <td>{a.time}</td>
//                     <td>
//                       <span className="badge bg-success">Completed</span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewSchedule;

import React, { useEffect, useState } from "react";
import AppointmentService from "../AppointmentService";

const ViewSchedule = () => {
  const doctor = JSON.parse(localStorage.getItem("user"));
  const doctorId = doctor?.doctor_id || doctor?.doctorId;

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!doctorId) return;

    AppointmentService.getAppointment()
      .then((res) => {
        const completed = (res.data || [])
          .filter(
            (a) =>
              (a.doctor_id === doctorId || a.doctorId === doctorId) &&
              a.status === "Completed",
          )
          .map((a) => ({
            appointmentId: a.appointment_id || a.appointmentId,
            patientName: a.patient_name || a.patientName || "N/A",
            appointmentDate: a.appointment_date || a.appointmentDate || "",
            time: a.time || "--",
            status: a.status,
          }));

        setAppointments(completed);
      })
      .catch((err) => console.error(err));
  }, [doctorId]);

  return (
    <div className="container mt-4">
      <div className="card shadow border-0">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">✅ Completed Appointments</h5>
        </div>

        <div className="card-body">
          {appointments.length === 0 ? (
            <div className="alert alert-info text-center">
              No completed appointments
            </div>
          ) : (
            <table className="table table-hover text-center align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((a, i) => (
                  <tr key={a.appointmentId}>
                    <td>{i + 1}</td>
                    <td>{a.patientName}</td>
                    <td>
                      {a.appointmentDate
                        ? a.appointmentDate.split("T")[0]
                        : "--"}
                    </td>
                    <td>{a.time}</td>
                    <td>
                      <span className="badge bg-success">{a.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewSchedule;
