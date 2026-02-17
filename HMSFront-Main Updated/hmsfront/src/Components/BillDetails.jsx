// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import BillingService from "../BillingService";
// import jsPDF from "jspdf";

// const BillDetails = () => {
//   const { billId } = useParams();
//   const navigate = useNavigate();

//   const [bill, setBill] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     BillingService.getBillByBillId(billId)
//       .then((res) => {
//         if (!res.data) {
//           setError("Bill details not found");
//         } else {
//           setBill(res.data);
//         }
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to load bill details");
//       })
//       .finally(() => setLoading(false));
//   }, [billId]);

//   const downloadBill = () => {
//     if (!bill) return;

//     const doc = new jsPDF();
//     doc.setFontSize(14);

//     doc.text("Lifeline Hospital", 20, 20);
//     doc.text(`Bill ID: ${bill.bill_id ?? "-"}`, 20, 30);
//     doc.text(`Patient Name: ${bill.patient_name ?? "-"}`, 20, 40);
//     doc.text(`Total Amount: ₹${bill.total_amount ?? 0}`, 20, 50);
//     doc.text(
//       `Paid Amount: ₹${bill.paid_amount ?? bill.total_amount ?? 0}`,
//       20,
//       60
//     );
//     doc.text(`Payment Status: ${bill.payment_Status ?? "-"}`, 20, 70);
//     doc.text(`Payment Mode: ${bill.payment_mode ?? "-"}`, 20, 80);

//     doc.text("Prescriptions:", 20, 95);

//     const prescriptions = bill.prescriptions || [];
//     if (prescriptions.length === 0) {
//       doc.text("No prescriptions available", 25, 105);
//     } else {
//       prescriptions.forEach((p, i) => {
//         doc.text(
//           `${i + 1}. ${p.medicine ?? "-"} - ${p.dosage ?? "-"}`,
//           25,
//           105 + i * 10
//         );
//       });
//     }

//     doc.save(`Bill_${bill.bill_id}.pdf`);
//   };

//   if (loading)
//     return <p className="text-center mt-4">Loading bill details...</p>;

//   if (error) {
//     return (
//       <div className="container mt-4">
//         <div className="alert alert-danger">{error}</div>
//         <button className="btn btn-secondary" onClick={() => navigate(-1)}>
//           Go Back
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <h3 className="text-primary mb-3">Bill Details</h3>

//       <div className="card shadow p-4">
//         <p>
//           <strong>Patient Name:</strong> {bill.patient_name ?? "-"}
//         </p>
//         <p>
//           <strong>Bill ID:</strong> {bill.bill_id}
//         </p>
//         <p>
//           <strong>Total Amount:</strong> ₹{bill.total_amount ?? 0}
//         </p>
//         <p>
//           <strong>Paid Amount:</strong> ₹
//           {bill.paid_amount ?? bill.total_amount ?? 0}
//         </p>
//         <p>
//           <strong>Payment Status:</strong> {bill.payment_Status ?? "-"}
//         </p>
//         <p>
//           <strong>Payment Mode:</strong> {bill.payment_mode ?? "-"}
//         </p>

//         <hr />

//         <h5>Prescriptions</h5>

//         {bill.prescriptions && bill.prescriptions.length > 0 ? (
//           <ul>
//             {bill.prescriptions.map((p, index) => (
//               <li key={index}>
//                 {p.medicine ?? "-"} — {p.dosage ?? "-"}
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p className="text-muted">No prescriptions available</p>
//         )}

//         <div className="d-flex gap-3 mt-4">
//           <button className="btn btn-success" onClick={downloadBill}>
//             Download Bill
//           </button>

//           <button className="btn btn-secondary" onClick={() => navigate(-1)}>
//             Back
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BillDetails;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BillingService from "../BillingService";
import jsPDF from "jspdf";
import {
  FaFileInvoice,
  FaUser,
  FaRupeeSign,
  FaCreditCard,
  FaDownload,
  FaArrowLeft,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

const BillDetails = () => {
  const { billId } = useParams();
  const navigate = useNavigate();

  const [bill, setBill] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  /* ===== FETCH BILL (UNCHANGED) ===== */
  useEffect(() => {
    BillingService.getBillByBillId(billId)
      .then((res) => {
        if (!res.data) {
          setError("Bill details not found");
        } else {
          setBill(res.data);
        }
      })
      .catch(() => setError("Failed to load bill details"))
      .finally(() => setLoading(false));
  }, [billId]);

  /* ===== PDF DOWNLOAD (UNCHANGED) ===== */
  const downloadBill = () => {
    if (!bill) return;

    const doc = new jsPDF();
    doc.setFontSize(14);

    doc.text("Lifeline Hospital", 20, 20);
    doc.text(`Bill ID: ${bill.bill_id ?? "-"}`, 20, 30);
    doc.text(`Patient Name: ${patientName}`, 20, 40);
    doc.text(`Total Amount: ₹${bill.total_amount ?? 0}`, 20, 50);
    doc.text(
      `Paid Amount: ₹${bill.paid_amount ?? bill.total_amount ?? 0}`,
      20,
      60,
    );
    doc.text(`Payment Status: ${bill.payment_Status ?? "-"}`, 20, 70);
    doc.text(`Payment Mode: ${bill.payment_mode ?? "-"}`, 20, 80);

    doc.text("Prescriptions:", 20, 95);

    const prescriptions = bill.prescriptions || [];
    if (prescriptions.length === 0) {
      doc.text("No prescriptions available", 25, 105);
    } else {
      prescriptions.forEach((p, i) => {
        doc.text(
          `${i + 1}. ${p.medicine ?? "-"} - ${p.dosage ?? "-"}`,
          25,
          105 + i * 10,
        );
      });
    }

    doc.save(`Bill_${bill.bill_id}.pdf`);
  };

  if (loading) {
    return (
      <div className="text-center mt-5 fw-semibold text-muted">
        Loading bill details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft className="me-1" /> Back
        </button>
      </div>
    );
  }

  /* ===== 🔥 SAFE PATIENT NAME RESOLUTION ===== */
  const patientName =
    bill.patient_name ||
    bill.patientName ||
    bill.patient?.name ||
    bill.patient?.Name ||
    bill.user?.name ||
    "N/A";

  const status = bill.payment_Status || "Pending";
  const isPaid = status.toLowerCase() === "paid";

  return (
    <div className="bill-details-page">
      {/* ===== HEADER ===== */}
      <div className="bill-details-header">
        <div>
          <h4 className="fw-bold mb-1">Bill Details</h4>
          <p className="text-muted mb-0">Invoice & payment summary</p>
        </div>
        <FaFileInvoice className="header-icon" />
      </div>

      {/* ===== CONTENT CARD ===== */}
      <div className="bill-info-card">
        <div className="info-grid">
          <div>
            <span className="label">
              <FaUser /> Patient Name
            </span>
            <p className="fw-semibold">{patientName}</p>
          </div>

          <div>
            <span className="label">
              <FaFileInvoice /> Bill ID
            </span>
            <p className="fw-semibold">#{bill.bill_id}</p>
          </div>

          <div>
            <span className="label">
              <FaRupeeSign /> Total Amount
            </span>
            <p className="amount">₹{bill.total_amount ?? 0}</p>
          </div>

          <div>
            <span className="label">
              <FaRupeeSign /> Paid Amount
            </span>
            <p className="amount">
              ₹{bill.paid_amount ?? bill.total_amount ?? 0}
            </p>
          </div>

          <div>
            <span className="label">
              <FaCreditCard /> Payment Mode
            </span>
            <p>{bill.payment_mode ?? "-"}</p>
          </div>

          <div>
            <span className="label">Payment Status</span>
            <span className={`status-pill ${isPaid ? "paid" : "pending"}`}>
              {isPaid ? <FaCheckCircle /> : <FaClock />}
              {status}
            </span>
          </div>
        </div>

        <hr />

        {/* ===== PRESCRIPTIONS ===== */}
        <h6 className="fw-bold mb-2">Prescriptions</h6>

        {bill.prescriptions?.length > 0 ? (
          <ul className="prescription-list">
            {bill.prescriptions.map((p, index) => (
              <li key={index}>
                <strong>{p.medicine ?? "-"}</strong>{" "}
                <span className="text-muted">{p.dosage ?? "-"}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">No prescriptions available</p>
        )}

        {/* ===== ACTIONS ===== */}
        <div className="d-flex gap-3 mt-4">
          <button
            className="btn btn-success rounded-pill px-4"
            onClick={downloadBill}
          >
            <FaDownload className="me-1" />
            Download Bill
          </button>

          <button
            className="btn btn-outline-secondary rounded-pill px-4"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="me-1" />
            Back
          </button>
        </div>
      </div>

      {/* ===== UI STYLES ===== */}
      <style>{`
        .bill-details-page {
          padding: 24px;
        }

        .bill-details-header {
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

        .bill-info-card {
          margin-top: 20px;
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }

        .label {
          font-size: 13px;
          color: #6c757d;
          display: flex;
          gap: 6px;
          align-items: center;
          margin-bottom: 4px;
        }

        .amount {
          font-weight: 700;
          color: #198754;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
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

        .prescription-list li {
          margin-bottom: 6px;
        }
      `}</style>
    </div>
  );
};

export default BillDetails;
