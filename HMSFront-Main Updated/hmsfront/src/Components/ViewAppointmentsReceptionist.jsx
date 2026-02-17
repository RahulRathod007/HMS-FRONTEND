// import React, { useEffect, useState } from "react";
// import AppointmentService from "../AppointmentService";
// import PatientsService from "../PatientsService";
// import DoctorsService from "../DoctorsService";
// import Swal from "sweetalert2";

// const ViewAppointmentsReceptionist = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [patients, setPatients] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [editData, setEditData] = useState(null);

//   useEffect(() => {
//     loadAll();
//   }, []);

//   const loadAll = async () => {
//     const a = await AppointmentService.getAppointment();
//     const p = await PatientsService.getPatients();
//     const d = await DoctorsService.getDoctors();

//     setAppointments(a.data);
//     setPatients(p.data);
//     setDoctors(d.data);
//   };

//   const getPatientName = (id) =>
//     patients.find((p) => p.patientId === id)?.name || "Unknown";

//   const getDoctorName = (id) =>
//     doctors.find((d) => d.doctorId === id)?.name || "Unknown";

//   const handleEdit = (a) => {
//     setEditData({
//       appointmentId: a.appointmentId,
//       appointmentDate: a.appointmentDate,
//       time: a.time,
//       status: a.status || "Pending",
//     });
//   };

//   const handleChange = (e) => {
//     setEditData({ ...editData, [e.target.name]: e.target.value });
//   };

//   const handleUpdate = async () => {
//     try {
//       await AppointmentService.updateAppointment(
//         editData.appointmentId,
//         editData
//       );
//       Swal.fire("Success", "Appointment Updated", "success");
//       setEditData(null);
//       loadAll();
//     } catch (err) {
//       Swal.fire("Error", "Failed to update appointment", "error");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h3 className="text-center mb-3">Manage Appointments</h3>

//       {editData && (
//         <div className="card p-3 mb-3">
//           <select
//             className="form-select mb-2"
//             name="status"
//             value={editData.status}
//             onChange={handleChange}
//           >
//             <option>Pending</option>
//             <option>Confirmed</option>
//             <option>Cancelled</option>
//           </select>

//           <input
//             type="date"
//             className="form-control mb-2"
//             name="appointmentDate"
//             value={editData.appointmentDate}
//             onChange={handleChange}
//           />

//           <input
//             type="time"
//             className="form-control mb-2"
//             name="time"
//             value={editData.time}
//             onChange={handleChange}
//           />

//           <button className="btn btn-success" onClick={handleUpdate}>
//             Update
//           </button>
//         </div>
//       )}

//       <table className="table table-bordered text-center">
//         <thead className="table-dark">
//           <tr>
//             <th>ID</th>
//             <th>Patient</th>
//             <th>Doctor</th>
//             <th>Date</th>
//             <th>Time</th>
//             <th>Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {appointments.map((a) => (
//             <tr key={a.appointmentId}>
//               <td>{a.appointmentId}</td>
//               <td>{getPatientName(a.patientId)}</td>
//               <td>{getDoctorName(a.doctorId)}</td>
//               <td>{a.appointmentDate}</td>
//               <td>{a.time}</td>
//               <td>
//                 <span
//                   className={`badge ${
//                     a.status === "Confirmed"
//                       ? "bg-success"
//                       : a.status === "Cancelled"
//                       ? "bg-danger"
//                       : "bg-warning text-dark"
//                   }`}
//                 >
//                   {a.status}
//                 </span>
//               </td>
//               <td>
//                 <button
//                   className="btn btn-primary btn-sm"
//                   onClick={() => handleEdit(a)}
//                 >
//                   Edit
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ViewAppointmentsReceptionist;

import React, { useEffect, useState } from "react";
import AppointmentService from "../AppointmentService";
import PatientsService from "../PatientsService";
import DoctorsService from "../DoctorsService";
import Swal from "sweetalert2";

import {
  FaEdit,
  FaUserMd,
  FaUserInjured,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";

const ViewAppointmentsReceptionist = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [editData, setEditData] = useState(null);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [a, p, d] = await Promise.all([
        AppointmentService.getAppointment(),
        PatientsService.getPatients(),
        DoctorsService.getDoctors(),
      ]);

      setAppointments(a.data || []);
      setPatients(p.data || []);
      setDoctors(d.data || []);
    } catch {
      Swal.fire("Error", "Failed to load appointments", "error");
    }
  };

  /* ================= SAFE NAME MAPPING ================= */
  const getPatientName = (id) => {
    const patient = patients.find(
      (p) => p.patientId === id || p.id === id || p.patient_id === id,
    );
    return patient ? patient.name : "Unknown Patient";
  };

  const getDoctorName = (id) => {
    const doctor = doctors.find(
      (d) =>
        d.doctorId === id ||
        d.doctorid === id ||
        d.doctor_id === id ||
        d.id === id,
    );
    return doctor ? doctor.name : "Unknown Doctor";
  };

  /* ================= EDIT ================= */
  const handleEdit = (a) => {
    setEditData({
      appointmentId: a.appointmentId,
      appointmentDate: a.appointmentDate,
      time: a.time,
      status: a.status || "Pending",
    });
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      await AppointmentService.updateAppointment(
        editData.appointmentId,
        editData,
      );
      Swal.fire("Updated", "Appointment updated successfully", "success");
      setEditData(null);
      loadAll();
    } catch {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  /* ================= STATUS BADGE ================= */
  const renderStatus = (status) => {
    if (status === "Confirmed")
      return <span className="badge bg-success">Confirmed</span>;
    if (status === "Cancelled")
      return <span className="badge bg-danger">Cancelled</span>;
    return <span className="badge bg-warning text-dark">Pending</span>;
  };

  return (
    <div className="container-fluid px-2 px-md-4 mt-4">
      <h4 className="fw-bold text-primary mb-3">📋 Manage Appointments</h4>

      {/* ================= EDIT PANEL ================= */}
      {editData && (
        <div
          className="card border-0 shadow-sm mb-4"
          style={{ borderRadius: "14px" }}
        >
          <div className="card-body">
            <h6 className="fw-bold mb-3">Edit Appointment</h6>

            <div className="row g-3">
              <div className="col-md-4">
                <label className="small fw-semibold">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={editData.status}
                  onChange={handleChange}
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Cancelled</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="small fw-semibold">Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="appointmentDate"
                  value={editData.appointmentDate}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="small fw-semibold">Time</label>
                <input
                  type="time"
                  className="form-control"
                  name="time"
                  value={editData.time}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="text-end mt-3">
              <button className="btn btn-success px-4" onClick={handleUpdate}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TABLE ================= */}
      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>
                <FaUserInjured className="me-1" /> Patient
              </th>
              <th>
                <FaUserMd className="me-1" /> Doctor
              </th>
              <th>
                <FaCalendarAlt className="me-1" /> Date
              </th>
              <th>
                <FaClock className="me-1" /> Time
              </th>
              <th>Status</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length > 0 ? (
              appointments.map((a) => (
                <tr key={a.appointmentId}>
                  <td className="fw-semibold">{a.appointmentId}</td>
                  <td>{getPatientName(a.patientId)}</td>
                  <td>{getDoctorName(a.doctorId)}</td>
                  <td>{a.appointmentDate}</td>
                  <td>{a.time}</td>
                  <td>{renderStatus(a.status)}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => handleEdit(a)}
                    >
                      <FaEdit /> Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-muted py-4">
                  No appointments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewAppointmentsReceptionist;
