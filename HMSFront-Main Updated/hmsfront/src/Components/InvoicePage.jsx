// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import jsPDF from "jspdf";
// import BillingService from "../BillingService";
// import "bootstrap/dist/css/bootstrap.min.css";

// const InvoicePage = () => {
//   const { billId } = useParams();
//   const [bill, setBill] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     BillingService.getBillByBillId(billId)
//       .then((res) => setBill(res.data))
//       .catch((err) => console.error(err));
//   }, [billId]);

//   const generatePDF = () => {
//     const doc = new jsPDF();
//     doc.setFontSize(18);
//     doc.text("LifeLine Hospital", 105, 20, null, null, "center");

//     doc.setFontSize(14);
//     doc.text("INVOICE", 105, 30, null, null, "center");
//     doc.line(10, 35, 200, 35);

//     doc.setFontSize(12);
//     let y = 45;

//     doc.text(`Bill ID: ${bill.bill_id}`, 20, y);
//     y += 10;
//     doc.text(`Patient Name: ${bill.patientName}`, 20, y);
//     y += 10;
//     doc.text(`Total Amount: ₹${bill.total_amount}`, 20, y);
//     y += 10;
//     doc.text(`Payment Status: ${bill.payment_Status}`, 20, y);
//     y += 10;
//     doc.text(`Payment Mode: ${bill.payment_mode}`, 20, y);

//     doc.line(10, y + 10, 200, y + 10);
//     doc.setFontSize(10);
//     doc.text("Thank you for choosing Life Hospital.", 105, y + 20, null, null, "center");
//     doc.save(`Invoice_Bill_${bill.bill_id}.pdf`);
//   };

//   if (!bill) return <div className="text-center mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <div className="d-flex justify-content-start mb-3">
//         <button className="btn btn-outline-primary" onClick={() => navigate('/receptionist/dashboard')}>
//           ← Back to Home
//         </button>
//       </div>
//       <div className="row justify-content-center">
//         <div className="col-md-8">
//           <div className="card shadow-lg">
//             <div className="card-header bg-primary text-white">
//               <h4 className="mb-0">Invoice</h4>
//             </div>
//             <div className="card-body">
//               <p><strong>Bill ID:</strong> {bill.bill_id}</p>
//               <p><strong>Patient Name:</strong> {bill.patientName}</p>
//               <p><strong>Total Amount:</strong> ₹{bill.total_amount}</p>
//               <p><strong>Status:</strong> {bill.payment_Status}</p>
//               <p><strong>Payment Mode:</strong> {bill.payment_mode}</p>
//               <div className="text-end">
//                 <button className="btn btn-outline-danger" onClick={generatePDF}>
//                   Download PDF
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InvoicePage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import BillingService from "../BillingService";
import "bootstrap/dist/css/bootstrap.min.css";

const InvoicePage = () => {
  const { billId } = useParams();
  const [bill, setBill] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    BillingService.getBillByBillId(billId)
      .then((res) => setBill(res.data))
      .catch((err) => console.error(err));
  }, [billId]);

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("LifeLine Hospital", 105, 20, null, null, "center");

    doc.setFontSize(14);
    doc.text("INVOICE", 105, 30, null, null, "center");
    doc.line(10, 35, 200, 35);

    doc.setFontSize(12);
    let y = 50;
    doc.text(`Bill ID: ${bill.bill_id}`, 20, y);
    y += 10;
    doc.text(`Patient Name: ${bill.patientName}`, 20, y);
    y += 10;
    doc.text(`Total Amount: ₹${bill.total_amount}`, 20, y);
    y += 10;
    doc.text(`Payment Status: ${bill.payment_Status}`, 20, y);
    y += 10;
    doc.text(`Payment Mode: ${bill.payment_mode}`, 20, y);

    doc.line(10, y + 10, 200, y + 10);
    doc.setFontSize(10);
    doc.text(
      "Thank you for choosing LifeLine Hospital.",
      105,
      y + 20,
      null,
      null,
      "center",
    );

    doc.save(`Invoice_Bill_${bill.bill_id}.pdf`);
  };

  if (!bill) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        background: "linear-gradient(120deg, #f8f9fa, #eef2f7)",
      }}
    >
      <div className="container">
        {/* Top bar */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/receptionist/dashboard")}
          >
            ← Back to Dashboard
          </button>

          <span className="text-muted">Invoice #{bill.bill_id}</span>
        </div>

        {/* Invoice Card */}
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-9">
            <div
              className="card border-0 shadow-lg"
              style={{ borderRadius: "20px" }}
            >
              {/* Header */}
              <div
                className="p-4 text-white"
                style={{
                  background: "linear-gradient(135deg, #0d6efd, #20c997)",
                  borderTopLeftRadius: "20px",
                  borderTopRightRadius: "20px",
                }}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h4 className="mb-1">LifeLine Hospital</h4>
                    <small>Healthcare Billing Invoice</small>
                  </div>
                  <span
                    className={`badge px-4 py-2 fs-6 ${
                      bill.payment_Status === "Paid"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {bill.payment_Status}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="card-body p-5">
                <div className="row mb-4">
                  <div className="col-md-6">
                    <p className="text-muted mb-1">Patient Name</p>
                    <h6>{bill.patientName}</h6>
                  </div>

                  <div className="col-md-6 text-md-end">
                    <p className="text-muted mb-1">Payment Mode</p>
                    <h6>{bill.payment_mode}</h6>
                  </div>
                </div>

                <div className="border rounded-3 p-4 mb-4 bg-light">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Bill Amount</span>
                    <span>₹{bill.total_amount}</span>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between fs-5 fw-bold">
                    <span>Total Payable</span>
                    <span className="text-success">₹{bill.total_amount}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="d-flex justify-content-end gap-3">
                  <button
                    className="btn btn-outline-danger px-4"
                    onClick={generatePDF}
                  >
                    Download Invoice
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="card-footer text-center text-muted small py-3">
                This is a system generated invoice • LifeLine Hospital
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;
