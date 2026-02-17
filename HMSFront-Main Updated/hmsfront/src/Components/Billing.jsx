// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { FaCheck, FaFileInvoice, FaMoneyCheckAlt } from "react-icons/fa";
// import BillingService from "../BillingService";

// const Billing = () => {
//   const [bills, setBills] = useState([]);
//   const [refresh, setRefresh] = useState(false);
//   const [selectedModes, setSelectedModes] = useState({});

//   useEffect(() => {
//     fetchBills();
//   }, [refresh]);

//   const fetchBills = () => {
//     BillingService.getAllBillWithName()
//       .then((res) => setBills(res.data))
//       .catch((err) => console.error(err));
//   };

//   const handlePayment = (billId, mode) => {
//     if (!mode) {
//       alert("Please select payment mode.");
//       return;
//     }

//     BillingService.updatePayment(billId, mode)
//       .then(() => {
//         alert("Payment updated successfully");
//         setRefresh(!refresh);
//       })
//       .catch((err) => console.error(err));
//   };

//   const handleModeChange = (billId, mode) => {
//     setSelectedModes((prevModes) => ({
//       ...prevModes,
//       [billId]: mode,
//     }));
//   };

//   return (
//     <div className="container mt-4">
//       <h2 className="mb-4 text-primary">🧾 Billing Management</h2>

//       <div className="table-responsive">
//         <table className="table table-bordered table-striped">
//           <thead className="table-dark">
//             <tr>
//               <th>Bill ID</th>
//               <th>Patient Name</th>
//               <th>Amount</th>
//               <th>Status</th>
//               <th>Payment Mode</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bills.map((bill) => (
//               <tr key={bill.bill_id}>
//                 <td>{bill.bill_id}</td>
//                 <td>{bill.patientName || "Unknown"}</td>
//                 <td>₹{bill.total_amount}</td>
//                 <td>
//                   {bill.payment_Status === "Paid" ? (
//                     <span className="text-success fw-bold">Paid</span>
//                   ) : (
//                     <span className="text-danger fw-bold">Pending</span>
//                   )}
//                 </td>
//                 <td>
//                   {bill.payment_Status === "Paid" ? (
//                     bill.payment_mode
//                   ) : (
//                     <select
//                       className="form-select"
//                       value={selectedModes[bill.bill_id] || ""}
//                       onChange={(e) =>
//                         handleModeChange(bill.bill_id, e.target.value)
//                       }
//                     >
//                       <option value="">Select</option>
//                       <option value="Cash">Cash</option>
//                       <option value="Card">Card</option>
//                       <option value="UPI">UPI</option>
//                     </select>
//                   )}
//                 </td>
//                 <td>
//                   {bill.payment_Status === "Paid" ? (
//                     <button
//                       className="btn btn-sm btn-outline-primary"
//                       onClick={() =>
//                         window.open(`/invoice/${bill.bill_id}`, "_blank")
//                       }
//                     >
//                       <FaFileInvoice /> Invoice
//                     </button>
//                   ) : (
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() =>
//                         handlePayment(bill.bill_id, selectedModes[bill.bill_id])
//                       }

//                     >
//                       <FaCheck className="me-1" /> Pay Now
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//             {bills.length === 0 && (
//               <tr>
//                 <td colSpan="6" className="text-center">
//                   No bills available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Billing;

import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaFileInvoiceDollar } from "react-icons/fa";
import BillingService from "../BillingService";
import Swal from "sweetalert2";

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [selectedModes, setSelectedModes] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = () => {
    setLoading(true);
    BillingService.getAllBillWithName()
      .then((res) => setBills(res.data || []))
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Failed to load bills", "error");
      })
      .finally(() => setLoading(false));
  };

  const handleModeChange = (billId, mode) => {
    setSelectedModes((prev) => ({ ...prev, [billId]: mode }));
  };

  const handlePayment = (bill) => {
    const mode = selectedModes[bill.bill_id];
    if (!mode) {
      Swal.fire("Select Mode", "Please choose payment mode", "warning");
      return;
    }

    BillingService.updatePayment(bill.bill_id, mode)
      .then(() => {
        Swal.fire("Success", "Payment updated successfully", "success");
        loadBills();
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Payment failed", "error");
      });
  };

  return (
    <div className="container-fluid mt-4">
      <h3 className="text-primary fw-bold mb-3">🧾 Billing Management</h3>
      <p className="text-muted small mb-4">
        Bills are generated after doctor completes prescription
      </p>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
          <p className="mt-2">Loading bills...</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Bill ID</th>
                <th>Patient Name</th>
                <th>Amount (₹)</th>
                <th>Status</th>
                <th>Payment Mode</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bills.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    No bills available
                  </td>
                </tr>
              ) : (
                bills.map((bill) => (
                  <tr key={bill.bill_id}>
                    <td className="fw-semibold">{bill.bill_id}</td>
                    <td>{bill.patientName || "Unknown"}</td>
                    <td className="fw-bold">₹{bill.total_amount}</td>

                    <td>
                      {bill.payment_Status === "Paid" ? (
                        <span className="badge bg-success">
                          <FaCheckCircle className="me-1" />
                          Paid
                        </span>
                      ) : (
                        <span className="badge bg-warning text-dark">
                          Pending
                        </span>
                      )}
                    </td>

                    <td>
                      {bill.payment_Status === "Paid" ? (
                        <span className="fw-semibold">{bill.payment_mode}</span>
                      ) : (
                        <select
                          className="form-select form-select-sm"
                          value={selectedModes[bill.bill_id] || ""}
                          onChange={(e) =>
                            handleModeChange(bill.bill_id, e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          <option value="Cash">Cash</option>
                          <option value="Card">Card</option>
                          <option value="UPI">UPI</option>
                        </select>
                      )}
                    </td>

                    <td>
                      {bill.payment_Status === "Paid" ? (
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() =>
                            window.open(`/invoice/${bill.bill_id}`, "_blank")
                          }
                        >
                          <FaFileInvoiceDollar className="me-1" />
                          Invoice
                        </button>
                      ) : (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handlePayment(bill)}
                        >
                          Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Billing;
