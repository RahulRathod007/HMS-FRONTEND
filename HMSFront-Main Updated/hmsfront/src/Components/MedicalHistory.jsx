// import React, { useEffect, useState } from "react";
// import CheckupService from "../CheckupService";
// import { useNavigate } from "react-router-dom";

// const MedicalHistory = () => {
//     const navigate = useNavigate();
//   const [history, setHistory] = useState([]);
//   const [patientId, setPatientId] = useState(null);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       const user = JSON.parse(storedUser);
//       setPatientId(user.patient_id || user.id);
//     }
//   }, []);

//   useEffect(() => {
//     if (patientId) {
//       CheckupService.showPrescriptionByID(patientId)
//         .then((res) => {
//           console.log("Medical History response:", res.data);
//           setHistory(res.data);
//         })
//         .catch((err) => {
//           console.error("Failed to fetch medical history", err);
//         });
//     }
//   }, [patientId]);

//   const handleBack = () => {
//     navigate("/user/dashboard");
//   };
//   return (
//     <div className="container mt-4">
//       <h3 className="mb-4">Your Medical History</h3>
//       <button className="btn btn-outline-primary mb-3" onClick={handleBack}>
//   ← Back to Dashboard
// </button>
//       {history.length === 0 ? (
//         <p>No medical history found.</p>
//       ) : (
//         <table className="table table-bordered">
//           <thead className="table-primary">
//             <tr>
//               <th>#</th>
//               <th>Appointment ID</th>
//               <th>Symptoms</th>
//               <th>Medicine</th>
//               <th>Tests Suggested</th>
//             </tr>
//           </thead>
//           <tbody>
//             {history.map((item, index) => (
//               <tr key={item.checkupid}>
//                 <td>{index + 1}</td>
//                 <td>{item.appointment_id}</td>
//                 <td>{item.symptoms}</td>
//                 <td>{item.medicine}</td>
//                 <td>{item.tests_suggested}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default MedicalHistory;

//UPDATE EMAIL MOBILE CHANGE

// import React, { useEffect, useState } from "react";
// import CheckupService from "../CheckupService";
// import { useNavigate } from "react-router-dom";

// const MedicalHistory = () => {
//   const navigate = useNavigate();

//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchMedicalHistory();
//   }, []);

//   const fetchMedicalHistory = async () => {
//     try {
//       // 🔥 Check all possible localStorage keys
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

//       console.log("Medical History response:", res.data);

//       setHistory(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Failed to fetch medical history", err);
//       setError("Unable to load medical history");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBack = () => {
//     navigate("/user/dashboard");
//   };

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <div className="spinner-border text-primary"></div>
//         <p className="mt-2">Loading medical history...</p>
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
//       <h3 className="mb-4">Your Medical History</h3>

//       <button className="btn btn-outline-primary mb-3" onClick={handleBack}>
//         ← Back to Dashboard
//       </button>

//       {history.length === 0 ? (
//         <div className="alert alert-info">No medical history found.</div>
//       ) : (
//         <table className="table table-bordered table-striped">
//           <thead className="table-primary">
//             <tr>
//               <th>#</th>
//               <th>Appointment ID</th>
//               <th>Symptoms</th>
//               <th>Medicine</th>
//               <th>Tests Suggested</th>
//             </tr>
//           </thead>
//           <tbody>
//             {history.map((item, index) => (
//               <tr key={item.checkupid || index}>
//                 <td>{index + 1}</td>
//                 <td>{item.appointment_id}</td>
//                 <td>{item.symptoms}</td>
//                 <td>{item.medicine || "N/A"}</td>
//                 <td>{item.tests_suggested || "None"}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default MedicalHistory;

import React, { useEffect, useState } from "react";
import CheckupService from "../CheckupService";
import { useNavigate } from "react-router-dom";
import {
  FaNotesMedical,
  FaArrowLeft,
  FaHeartbeat,
  FaPills,
  FaFlask,
  FaClipboardList,
} from "react-icons/fa";

const MedicalHistory = () => {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ===== LOGIC UNCHANGED ===== */
  useEffect(() => {
    fetchMedicalHistory();
  }, []);

  const fetchMedicalHistory = async () => {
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
      setHistory(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError("Unable to load medical history");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate("/user/dashboard");
  };

  /* ===== LOADING ===== */
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2 text-muted">Loading medical history...</p>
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
    <div className="medical-history-page">
      {/* ===== HEADER ===== */}
      <div className="medical-history-header">
        <div>
          <h4 className="fw-bold mb-1">Medical History</h4>
          <p className="text-muted mb-0">
            Complete overview of your past consultations
          </p>
        </div>
        <FaNotesMedical className="header-icon" />
      </div>

      {/* ===== EMPTY STATE ===== */}
      {history.length === 0 ? (
        <div className="alert alert-info mt-4">No medical history found.</div>
      ) : (
        <div className="medical-history-table-wrapper mt-4">
          <table className="table align-middle medical-history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Appointment ID</th>
                <th>Symptoms</th>
                <th>Medicine</th>
                <th>Tests Suggested</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => (
                <tr key={item.checkupid || index}>
                  <td>{index + 1}</td>

                  <td className="fw-semibold">
                    <FaClipboardList className="me-1 text-primary" />
                    {item.appointment_id}
                  </td>

                  <td>
                    <FaHeartbeat className="me-2 text-danger" />
                    {item.symptoms || "N/A"}
                  </td>

                  <td>
                    <FaPills className="me-2 text-success" />
                    {item.medicine || "N/A"}
                  </td>

                  <td>
                    <FaFlask className="me-2 text-warning" />
                    {item.tests_suggested || "None"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== STYLES ===== */}
      <style>{`
        .medical-history-page {
          padding: 24px;
        }

        .medical-history-header {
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

        .medical-history-table-wrapper {
          background: white;
          border-radius: 12px;
          padding: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .medical-history-table th {
          font-weight: 600;
          color: #555;
          border-bottom: 1px solid #dee2e6;
        }

        .medical-history-table tr:hover {
          background-color: #f8f9fa;
        }
      `}</style>
    </div>
  );
};

export default MedicalHistory;
