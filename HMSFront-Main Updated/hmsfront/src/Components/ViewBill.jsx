// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // Importing useNavigate
// import BillingService from "../BillingService";
// import Swal from "sweetalert2";

// const ViewBill = () => {
//   const [bills, setBills] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate(); // Hook for navigation

//   useEffect(() => {
//     const fetchBills = async () => {
//       try {
//         const storedUser = localStorage.getItem("user");
//         const user = JSON.parse(storedUser);

//         if (user && user.patient_id) {
//           const response = await BillingService.getAllBillByID(user.patient_id);
//           setBills(response.data);
//         }
//       } catch (err) {
//         console.error("Axios error:", err);

//         if (err.response && err.response.status === 500) {
//           setError(
//             "Something went wrong on the server. Please try again later."
//           );
//         } else {
//           setError("Error fetching bills. Please check your connection.");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBills();
//   }, []);

//   // Show a loading message while fetching bills
//   if (loading) {
//     return <p>Loading bills...</p>;
//   }

//   // Show error message if there is any
//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         {error}
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <h2 className="text-primary mb-4">View Bills</h2>

//       {/* Back Button */}
//       <button
//         className="btn btn-secondary mb-4"
//         onClick={() => navigate("/user/dashboard")} // Navigates to PatientDashboard
//       >
//         Back to Dashboard
//       </button>

//       {/* Show alert for no bills found */}
//       {bills.length === 0 ? (
//         <div className="alert alert-info" role="alert">
//           No bills found for this patient.
//         </div>
//       ) : (
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Bill ID</th>
//               <th>Total Amount</th>
//               <th>Payment Status</th>
//               <th>Payment Mode</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bills.map((bill, index) => (
//               <tr key={bill.bill_id}>
//                 <td>{index + 1}</td>
//                 <td>{bill.bill_id}</td>
//                 <td>{bill.total_amount}</td>
//                 <td>{bill.payment_Status}</td>
//                 <td>{bill.payment_mode}</td>
//                 <td>
//                   <button
//                     className="btn btn-info btn-sm"
//                     onClick={() => viewBillDetails(bill.bill_id)}
//                   >
//                     View Details
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// // Function to view bill details (can be a modal or navigate to a detailed page)
// const viewBillDetails = (billId) => {
//   Swal.fire({
//     title: "Bill Details",
//     text: `You selected Bill ID: ${billId}. Implement details here.`,
//     icon: "info",
//     confirmButtonText: "OK",
//   });
// };

// export default ViewBill;

// UPDATED EMAIL MOBILE CHANGE

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import BillingService from "../BillingService";

// const ViewBill = () => {
//   const [bills, setBills] = useState([]);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchBills();
//   }, []);

//   const fetchBills = async () => {
//     try {
//       // 🔥 CHECK MULTIPLE POSSIBLE KEYS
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

//       // 🔥 CHECK MULTIPLE POSSIBLE ID FIELDS
//       const patientId = user.patient_id || user.patientId || user.id;

//       if (!patientId) {
//         setError("Patient ID not found");
//         return;
//       }

//       const response = await BillingService.getAllBillByID(patientId);

//       console.log("Billing Response:", response.data);

//       setBills(Array.isArray(response.data) ? response.data : []);
//     } catch (err) {
//       console.error(err);
//       setError("Unable to fetch bills");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h3 className="text-primary mb-3">My Bills</h3>

//       {error && <div className="alert alert-danger">{error}</div>}

//       {!error && bills.length === 0 && (
//         <div className="alert alert-info">No bills found</div>
//       )}

//       {bills.length > 0 && (
//         <table className="table table-bordered">
//           <thead className="table-primary">
//             <tr>
//               <th>#</th>
//               <th>Bill ID</th>
//               <th>Total Amount</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bills.map((bill, index) => (
//               <tr key={bill.bill_id || bill.id}>
//                 <td>{index + 1}</td>
//                 <td>{bill.bill_id || bill.id}</td>
//                 <td>₹{bill.total_amount}</td>
//                 <td>{bill.payment_Status}</td>
//                 <td>
//                   <button
//                     className="btn btn-info btn-sm"
//                     onClick={() =>
//                       navigate(`/bill-details/${bill.bill_id || bill.id}`)
//                     }
//                   >
//                     View
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default ViewBill;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BillingService from "../BillingService";
import {
  FaFileInvoice,
  FaEye,
  FaMoneyBillWave,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

const ViewBill = () => {
  const [bills, setBills] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ===== LOGIC UNCHANGED =====
  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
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

      const response = await BillingService.getAllBillByID(patientId);
      setBills(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError("Unable to fetch bills");
    }
  };

  return (
    <div className="bill-page">
      {/* ===== PAGE HEADER ===== */}
      <div className="bill-header">
        <div>
          <h4 className="fw-bold mb-1">My Bills</h4>
          <p className="text-muted mb-0">
            View and manage your hospital payments
          </p>
        </div>
        <FaFileInvoice className="bill-header-icon" />
      </div>

      {/* ===== ERROR ===== */}
      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {/* ===== EMPTY ===== */}
      {!error && bills.length === 0 && (
        <div className="alert alert-info mt-3">No bills found</div>
      )}

      {/* ===== TABLE ===== */}
      {bills.length > 0 && (
        <div className="bill-table-wrapper mt-3">
          <table className="table align-middle bill-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Bill ID</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill, index) => {
                const status = bill.payment_Status || "Pending";
                const isPaid = status.toLowerCase() === "paid";

                return (
                  <tr key={bill.bill_id || bill.id}>
                    <td>{index + 1}</td>

                    <td className="fw-semibold">#{bill.bill_id || bill.id}</td>

                    <td className="fw-bold text-success">
                      <FaMoneyBillWave className="me-1" />₹{bill.total_amount}
                    </td>

                    <td>
                      <span
                        className={`status-pill ${isPaid ? "paid" : "pending"}`}
                      >
                        {isPaid ? (
                          <FaCheckCircle className="me-1" />
                        ) : (
                          <FaClock className="me-1" />
                        )}
                        {status}
                      </span>
                    </td>

                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary rounded-pill px-3"
                        onClick={() =>
                          navigate(`/bill-details/${bill.bill_id || bill.id}`)
                        }
                      >
                        <FaEye className="me-1" />
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== STYLES ===== */}
      <style>{`
        .bill-page {
          padding: 24px;
        }

        .bill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 16px 20px;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
        }

        .bill-header-icon {
          font-size: 34px;
          color: #0d6efd;
          opacity: 0.8;
        }

        .bill-table-wrapper {
          background: white;
          border-radius: 12px;
          padding: 10px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
        }

        .bill-table th {
          font-weight: 600;
          color: #555;
          border-bottom: 1px solid #dee2e6;
        }

        .bill-table tr:hover {
          background-color: #f8f9fa;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
        }

        .status-pill.paid {
          background: #e6f4ea;
          color: #198754;
        }

        .status-pill.pending {
          background: #fff3cd;
          color: #856404;
        }
      `}</style>
    </div>
  );
};

export default ViewBill;
