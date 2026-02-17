// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import CheckupService from "../CheckupService";

// const PatientPrescriptions = () => {
//   const navigate = useNavigate();
//   const [prescriptions, setPrescriptions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (!storedUser) {
//       setError("User not logged in");
//       setLoading(false);
//       return;
//     }

//     const user = JSON.parse(storedUser);
//     const patientId = user.patient_id || user.id;

//     if (!patientId) {
//       setError("Patient ID not found");
//       setLoading(false);
//       return;
//     }

//     CheckupService.showPrescriptionByID(patientId)
//       .then((res) => {
//         console.log("Prescription response:", res.data);
//         setPrescriptions(res.data || []);
//       })
//       .catch(() => {
//         setError("Failed to load prescriptions");
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <div className="spinner-border text-primary"></div>
//         <p className="mt-2">Loading prescriptions...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container mt-4">
//         <div className="alert alert-danger">{error}</div>
//         <button
//           className="btn btn-secondary"
//           onClick={() => navigate("/user/dashboard")}
//         >
//           Back to Dashboard
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <h3 className="text-primary mb-3">🩺 My Prescriptions</h3>

//       <button
//         className="btn btn-outline-primary mb-4"
//         onClick={() => navigate("/user/dashboard")}
//       >
//         ← Back to Dashboard
//       </button>

//       {prescriptions.length === 0 ? (
//         <div className="alert alert-info">No prescriptions found.</div>
//       ) : (
//         prescriptions.map((pres, index) => (
//           <div className="card shadow mb-4" key={index}>
//             <div className="card-header bg-primary text-white">
//               Appointment ID: {pres.appointment_id}
//             </div>

//             <div className="card-body">
//               <p>
//                 <strong>Patient Name:</strong> {pres.patientName}
//               </p>
//               <p>
//                 <strong>Symptoms:</strong> {pres.symptoms}
//               </p>

//               <hr />

//               <p>
//                 <strong>Medicines Prescribed:</strong>
//               </p>
//               <p>{pres.medicine || "Not mentioned"}</p>

//               <p>
//                 <strong>Tests Suggested:</strong>
//               </p>
//               <p>{pres.tests_suggested || "None"}</p>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default PatientPrescriptions;

// UPDATED EMAIL MOBILE CHANGE

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import CheckupService from "../CheckupService";

// const PatientPrescriptions = () => {
//   const navigate = useNavigate();
//   const [prescriptions, setPrescriptions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchPrescriptions();
//   }, []);

//   const fetchPrescriptions = async () => {
//     try {
//       // 🔥 CHECK ALL POSSIBLE KEYS
//       const storedUser =
//         localStorage.getItem("user") ||
//         localStorage.getItem("patient") ||
//         localStorage.getItem("loginUser") ||
//         localStorage.getItem("currentUser");

//       if (!storedUser) {
//         setError("Please login again");
//         return;
//       }

//       const user = JSON.parse(storedUser);
//       const patientId = user.patient_id || user.patientId || user.id;

//       if (!patientId) {
//         setError("Patient ID not found");
//         return;
//       }

//       const res = await CheckupService.showPrescriptionByID(patientId);

//       console.log("Prescription response:", res.data);

//       setPrescriptions(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load prescriptions");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <div className="spinner-border text-primary"></div>
//         <p className="mt-2">Loading prescriptions...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container mt-4">
//         <div className="alert alert-danger">{error}</div>
//         <button
//           className="btn btn-secondary"
//           onClick={() => navigate("/login")}
//         >
//           Go to Login
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <h3 className="text-primary mb-3">🩺 My Prescriptions</h3>

//       <button
//         className="btn btn-outline-primary mb-4"
//         onClick={() => navigate("/user/dashboard")}
//       >
//         ← Back to Dashboard
//       </button>

//       {prescriptions.length === 0 ? (
//         <div className="alert alert-info">No prescriptions found.</div>
//       ) : (
//         prescriptions.map((pres, index) => (
//           <div className="card shadow mb-4" key={index}>
//             <div className="card-header bg-primary text-white">
//               Appointment ID: {pres.appointment_id}
//             </div>

//             <div className="card-body">
//               <p>
//                 <strong>Patient Name:</strong> {pres.patientName}
//               </p>
//               <p>
//                 <strong>Symptoms:</strong> {pres.symptoms}
//               </p>
//               <hr />
//               <p>
//                 <strong>Medicines:</strong> {pres.medicine || "N/A"}
//               </p>
//               <p>
//                 <strong>Tests:</strong> {pres.tests_suggested || "None"}
//               </p>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default PatientPrescriptions;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CheckupService from "../CheckupService";
import {
  FaNotesMedical,
  FaUser,
  FaHeartbeat,
  FaPills,
  FaFlask,
  FaArrowLeft,
} from "react-icons/fa";

const PatientPrescriptions = () => {
  const navigate = useNavigate();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ===== LOGIC UNCHANGED ===== */
  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const storedUser =
        localStorage.getItem("user") ||
        localStorage.getItem("patient") ||
        localStorage.getItem("loginUser") ||
        localStorage.getItem("currentUser");

      if (!storedUser) {
        setError("Please login again");
        return;
      }

      const user = JSON.parse(storedUser);
      const patientId = user.patient_id || user.patientId || user.id;

      if (!patientId) {
        setError("Patient ID not found");
        return;
      }

      const res = await CheckupService.showPrescriptionByID(patientId);
      setPrescriptions(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError("Failed to load prescriptions");
    } finally {
      setLoading(false);
    }
  };

  /* ===== LOADING ===== */
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2 text-muted">Loading prescriptions...</p>
      </div>
    );
  }

  /* ===== ERROR ===== */
  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="prescription-page">
      {/* ===== HEADER ===== */}
      <div className="prescription-header">
        <div>
          <h4 className="fw-bold mb-1">My Prescriptions</h4>
          <p className="text-muted mb-0">
            View your consultation & treatment details
          </p>
        </div>
        <FaNotesMedical className="header-icon" />
      </div>

      {/* ===== EMPTY STATE ===== */}
      {prescriptions.length === 0 ? (
        <div className="alert alert-info mt-4">No prescriptions found.</div>
      ) : (
        <div className="row mt-4">
          {prescriptions.map((pres, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>
              <div className="prescription-card shadow-sm">
                {/* CARD HEADER */}
                <div className="card-top">
                  <span className="badge bg-primary">
                    Appointment #{pres.appointment_id}
                  </span>
                </div>

                {/* CARD BODY */}
                <div className="card-body">
                  <p>
                    <FaUser className="me-2 text-primary" />
                    <strong>Patient:</strong> {pres.patientName || "N/A"}
                  </p>

                  <p>
                    <FaHeartbeat className="me-2 text-danger" />
                    <strong>Symptoms:</strong> {pres.symptoms || "N/A"}
                  </p>

                  <hr />

                  <p>
                    <FaPills className="me-2 text-success" />
                    <strong>Medicines:</strong> {pres.medicine || "N/A"}
                  </p>

                  <p>
                    <FaFlask className="me-2 text-warning" />
                    <strong>Tests:</strong> {pres.tests_suggested || "None"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== STYLES ===== */}
      <style>{`
        .prescription-page {
          padding: 24px;
        }

        .prescription-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          padding: 18px 22px;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .header-icon {
          font-size: 36px;
          color: #0d6efd;
        }

        .prescription-card {
          background: #ffffff;
          border-radius: 14px;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .prescription-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(0,0,0,0.12);
        }

        .card-top {
          background: linear-gradient(135deg, #0d6efd, #4f9cff);
          padding: 12px;
          text-align: center;
        }

        .card-body {
          padding: 16px;
        }

        .card-body p {
          margin-bottom: 8px;
        }
      `}</style>
    </div>
  );
};

export default PatientPrescriptions;
