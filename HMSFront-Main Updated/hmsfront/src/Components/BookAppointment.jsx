// import React, { useEffect, useState } from "react";
// import Swal from "sweetalert2";
// import DoctorsService from "../DoctorsService";
// import PatientsService from "../PatientsService";
// import AppointmentService from "../AppointmentService";

// const BookAppointment = () => {
//   const [doctors, setDoctors] = useState([]);
//   const [patients, setPatients] = useState([]);

//   const [formData, setFormData] = useState({
//     patientId: "",
//     doctorId: "",
//     appointmentDate: "",
//     time: "",
//     status: "Pending",
//   });

//   useEffect(() => {
//     DoctorsService.getDoctors().then((res) => setDoctors(res.data));
//     PatientsService.getPatients().then((res) => setPatients(res.data));
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const payload = {
//       patientId: Number(formData.patientId),
//       doctorId: Number(formData.doctorId),
//       appointmentDate: formData.appointmentDate,
//       time: formData.time,
//       status: "Pending",
//     };

//     console.log("FINAL PAYLOAD 👉", payload);

//     AppointmentService.CreateAppointment(payload)
//       .then(() => {
//         Swal.fire("Success", "Appointment booked successfully", "success");

//         setFormData({
//           patientId: "",
//           doctorId: "",
//           appointmentDate: "",
//           time: "",
//           status: "Pending",
//         });
//       })
//       .catch((err) => {
//         console.error("SERVER ERROR:", err.response?.data || err);
//         Swal.fire("Error", "Could not book appointment", "error");
//       });
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card shadow p-4">
//         <h3 className="text-center text-primary mb-4">Book Appointment</h3>

//         <form onSubmit={handleSubmit}>
//           <div className="row g-3">
//             <div className="col-md-6">
//               <label>Patient</label>
//               <select
//                 className="form-select"
//                 name="patientId"
//                 value={formData.patientId}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select</option>
//                 {patients.map((p) => (
//                   <option key={p.patientId} value={p.patientId}>
//                     {p.patientId} - {p.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="col-md-6">
//               <label>Doctor</label>
//               <select
//                 className="form-select"
//                 name="doctorId"
//                 value={formData.doctorId}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select</option>
//                 {doctors.map((d) => (
//                   <option key={d.doctorid} value={d.doctorid}>
//                     {d.doctorid} - {d.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="col-md-6">
//               <label>Date</label>
//               <input
//                 type="date"
//                 className="form-control"
//                 name="appointmentDate"
//                 value={formData.appointmentDate}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-md-6">
//               <label>Time</label>
//               <input
//                 type="time"
//                 className="form-control"
//                 name="time"
//                 value={formData.time}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 text-center">
//               <button className="btn btn-success mt-3 px-4">Book Now</button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default BookAppointment;

import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import DoctorsService from "../DoctorsService";
import PatientsService from "../PatientsService";
import AppointmentService from "../AppointmentService";
import {
  FaUserInjured,
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaClipboardCheck,
} from "react-icons/fa";

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    appointmentDate: "",
    time: "",
    status: "Pending",
  });

  /* ===== LOGIC UNCHANGED ===== */
  useEffect(() => {
    DoctorsService.getDoctors().then((res) => setDoctors(res.data));
    PatientsService.getPatients().then((res) => setPatients(res.data));
  }, []);

  /* ===== LOGIC UNCHANGED ===== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  /* ===== LOGIC UNCHANGED ===== */
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      patientId: Number(formData.patientId),
      doctorId: Number(formData.doctorId),
      appointmentDate: formData.appointmentDate,
      time: formData.time,
      status: "Pending",
    };

    AppointmentService.CreateAppointment(payload)
      .then(() => {
        Swal.fire("Success", "Appointment booked successfully", "success");

        setFormData({
          patientId: "",
          doctorId: "",
          appointmentDate: "",
          time: "",
          status: "Pending",
        });
      })
      .catch((err) => {
        Swal.fire("Error", "Could not book appointment", "error");
      });
  };

  return (
    <>
      {/* ===== BACKGROUND ===== */}
      <div className="appointment-bg">
        <div className="appointment-card shadow-lg">
          {/* HEADER */}
          <div className="text-center mb-4">
            <div className="icon-circle">
              <FaClipboardCheck />
            </div>
            <h4 className="fw-bold text-primary mt-2">Book Appointment</h4>
            <p className="text-muted small">
              Schedule patient consultation easily
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* PATIENT */}
              <div className="col-md-6">
                <label className="form-label">Patient</label>
                <div className="input-group">
                  <span className="input-group-text bg-primary text-white">
                    <FaUserInjured />
                  </span>
                  <select
                    className="form-select"
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Patient</option>
                    {patients.map((p) => (
                      <option key={p.patientId} value={p.patientId}>
                        {p.patientId} - {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* DOCTOR */}
              <div className="col-md-6">
                <label className="form-label">Doctor</label>
                <div className="input-group">
                  <span className="input-group-text bg-success text-white">
                    <FaUserMd />
                  </span>
                  <select
                    className="form-select"
                    name="doctorId"
                    value={formData.doctorId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map((d) => (
                      <option key={d.doctorid} value={d.doctorid}>
                        {d.doctorid} - {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* DATE */}
              <div className="col-md-6">
                <label className="form-label">Appointment Date</label>
                <div className="input-group">
                  <span className="input-group-text bg-info text-white">
                    <FaCalendarAlt />
                  </span>
                  <input
                    type="date"
                    className="form-control"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* TIME */}
              <div className="col-md-6">
                <label className="form-label">Time</label>
                <div className="input-group">
                  <span className="input-group-text bg-warning text-white">
                    <FaClock />
                  </span>
                  <input
                    type="time"
                    className="form-control"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* BUTTON */}
              <div className="col-12 text-center">
                <button className="btn btn-gradient mt-3 px-5">
                  Book Appointment
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* ===== UI STYLES (ONLY UI) ===== */}
      <style>{`
        .appointment-bg {
          min-height: 100vh;
          width: 100%;
          background: linear-gradient(135deg, #74ebd5, #9face6);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px 15px;
        }

        .appointment-card {
          width: 100%;
          max-width: 900px;
          background: white;
          border-radius: 20px;
          padding: 10px;
          animation: floatCard 3s ease-in-out infinite;
        }

        @keyframes floatCard {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }

        .icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4facfe, #00c6ff);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          margin: auto;
        }

        .btn-gradient {
          background: linear-gradient(135deg, #4facfe, #00c6ff);
          border: none;
          color: white;
          padding: 12px 30px;
          border-radius: 30px;
          font-weight: 600;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-gradient:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }
      `}</style>
    </>
  );
};

export default BookAppointment;
