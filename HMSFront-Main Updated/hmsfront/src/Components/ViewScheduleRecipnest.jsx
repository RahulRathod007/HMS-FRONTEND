// import { useEffect, useState } from "react";
// import AppointmentService from "../AppointmentService";
// import PatientsService from "../PatientsService";
// import DoctorsService from "../DoctorsService";
// import Swal from "sweetalert2";

// export default function ViewScheduleReceptionist() {
//   const [appointments, setAppointments] = useState([]);
//   const [patients, setPatients] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const recordsPerPage = 3;

//   useEffect(() => {
//     const fetchAppointments = async () => {
//       try {
//         const [apptRes, patRes, docRes] = await Promise.all([
//           AppointmentService.getAppointment(),
//           PatientsService.getPatients(),
//           DoctorsService.getDoctors(),
//         ]);
//         setAppointments(apptRes.data);
//         setPatients(patRes.data);
//         setDoctors(docRes.data);
//       } catch (error) {
//         console.error("Failed to fetch data:", error);
//         Swal.fire("Error", "Failed to fetch data.", "error");
//       }
//     };

//     fetchAppointments();
//   }, []);

//   const getPatientName = (id) => {
//     const p = patients.find((pat) => pat.patientId === id || pat.id === id);
//     return p ? `${id} - ${p.name}` : `${id} - Unknown`;
//   };

//   const getDoctorName = (id) => {
//     const d = doctors.find((doc) => doc.doctorid === id);
//     return d ? d.name : "Unknown";
//   };

//   const groupedAppointments = appointments.reduce((groups, appt) => {
//     const date = appt.appointment_date;
//     if (!groups[date]) groups[date] = [];
//     groups[date].push(appt);
//     return groups;
//   }, {});

//   const sortedDates = Object.keys(groupedAppointments).sort(
//     (a, b) => new Date(b) - new Date(a)
//   );

//   const totalPages = Math.ceil(sortedDates.length / recordsPerPage);
//   const paginatedDates = sortedDates.slice(
//     (currentPage - 1) * recordsPerPage,
//     currentPage * recordsPerPage
//   );

//   return (
//     <div className="container mt-4">
//       <h3 className="text-center mb-4">📅 All Doctors' Schedules</h3>
//       {paginatedDates.map((date) => (
//         <div key={date} className="mb-4">
//           <h5 className="text-primary">Date: {date}</h5>
//           <div className="table-responsive">
//             <table className="table table-bordered text-center">
//               <thead className="table-dark">
//                 <tr>
//                   <th>Doctor Name</th>
//                   <th>Patient ID - Name</th>
//                   <th>Time</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {groupedAppointments[date].map((appt) => (
//                   <tr key={appt.appointment_id}>
//                     <td>{getDoctorName(appt.doctor_id)}</td>
//                     <td>{getPatientName(appt.patient_id)}</td>
//                     <td>{appt.time}</td>
//                     <td>{appt.status || "Pending"}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       ))}

//       {totalPages > 1 && (
//         <div className="d-flex justify-content-center mt-3">
//           <nav>
//             <ul className="pagination">
//               <li
//                 className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
//               >
//                 <button
//                   className="page-link"
//                   onClick={() => setCurrentPage(currentPage - 1)}
//                 >
//                   Previous
//                 </button>
//               </li>
//               {Array.from({ length: totalPages }, (_, i) => (
//                 <li
//                   key={i}
//                   className={`page-item ${
//                     currentPage === i + 1 ? "active" : ""
//                   }`}
//                 >
//                   <button
//                     className="page-link"
//                     onClick={() => setCurrentPage(i + 1)}
//                   >
//                     {i + 1}
//                   </button>
//                 </li>
//               ))}
//               <li
//                 className={`page-item ${
//                   currentPage === totalPages ? "disabled" : ""
//                 }`}
//               >
//                 <button
//                   className="page-link"
//                   onClick={() => setCurrentPage(currentPage + 1)}
//                 >
//                   Next
//                 </button>
//               </li>
//             </ul>
//           </nav>
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import AppointmentService from "../AppointmentService";
import PatientsService from "../PatientsService";
import DoctorsService from "../DoctorsService";
import Swal from "sweetalert2";

import {
  FaUserMd,
  FaUserInjured,
  FaClock,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function ViewScheduleReceptionist() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    Promise.all([
      AppointmentService.getAppointment(),
      PatientsService.getPatients(),
      DoctorsService.getDoctors(),
    ])
      .then(([a, p, d]) => {
        setAppointments(a.data || []);
        setPatients(p.data || []);
        setDoctors(d.data || []);
      })
      .catch(() => Swal.fire("Error", "Failed to load schedules", "error"));
  }, []);

  /* ================= SAFE HELPERS ================= */

  const getAppointmentDate = (appt) => {
    return (
      appt.appointment_date ||
      appt.appointmentDate ||
      appt.date ||
      "Unknown Date"
    );
  };

  const getPatientName = (id) => {
    const p = patients.find(
      (pat) => pat.patientId === id || pat.patient_id === id || pat.id === id,
    );
    return p ? p.name : "Unknown Patient";
  };

  const getDoctorName = (id) => {
    const d = doctors.find(
      (doc) => doc.doctorid === id || doc.doctor_id === id || doc.id === id,
    );
    return d ? d.name : "Unknown Doctor";
  };

  /* ================= GROUP BY DATE ================= */
  const groupedAppointments = appointments.reduce((acc, appt) => {
    const date = getAppointmentDate(appt);
    acc[date] = acc[date] || [];
    acc[date].push(appt);
    return acc;
  }, {});

  return (
    <div className="container-fluid px-2 px-md-4 mt-4">
      <h4 className="fw-bold text-primary mb-4 d-flex align-items-center gap-2">
        <FaCalendarAlt /> Doctor Schedule Timeline
      </h4>

      {Object.keys(groupedAppointments).length === 0 && (
        <div className="alert alert-info text-center">No schedules found</div>
      )}

      {Object.entries(groupedAppointments).map(([date, list]) => (
        <div key={date} className="mb-5">
          {/* DATE HEADER */}
          <div
            className="px-3 py-2 mb-3 fw-semibold d-flex align-items-center gap-2"
            style={{
              background: "#eef2ff",
              borderLeft: "6px solid #2563eb",
              borderRadius: "10px",
            }}
          >
            <FaCalendarAlt className="text-primary" />
            {date}
          </div>

          {/* APPOINTMENT CARDS */}
          <div className="row g-4">
            {list.map((a) => (
              <div
                key={a.appointment_id}
                className="col-xl-4 col-lg-6 col-md-6 col-12"
              >
                <div
                  className="card h-100 border-0 shadow-sm"
                  style={{
                    borderRadius: "18px",
                    transition: "all 0.3s ease",
                    animation: "fadeUp 0.5s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-6px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <div className="card-body">
                    <h6 className="fw-bold text-primary mb-2 d-flex align-items-center gap-2">
                      <FaUserMd /> Dr. {getDoctorName(a.doctor_id)}
                    </h6>

                    <p className="mb-1 small d-flex align-items-center gap-2">
                      <FaUserInjured className="text-secondary" />
                      <strong>Patient:</strong> {getPatientName(a.patient_id)}
                    </p>

                    <p className="mb-2 small d-flex align-items-center gap-2">
                      <FaClock className="text-secondary" />
                      <strong>Time:</strong> {a.time}
                    </p>

                    <span className="badge bg-success d-inline-flex align-items-center gap-1 px-3 py-2 rounded-pill">
                      <FaCheckCircle /> {a.status || "Confirmed"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* SIMPLE ANIMATION */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
