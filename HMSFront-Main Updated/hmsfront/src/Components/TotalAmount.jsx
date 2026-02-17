// import React, { useState, useEffect } from 'react';

// import BillingService from '../BillingService';
// import Swal from 'sweetalert2';

// const TotalAmount = () => {
//   const [totalAmount, setTotalAmount] = useState(0);

//   useEffect(() => {
//     BillingService.getAllbills().then((res) => {
//       const total = res.data.reduce((sum, bill) => sum + bill.total_amount, 0);
//       setTotalAmount(total);

//       Swal.fire({
//         title: 'Total Bill Amount in your Account',
//         text: `Total Amount: ₹${total}`,
//         icon: 'info',
//         confirmButtonText: 'OK'
//       });

//     }).catch((err) => {
//       console.error('Error fetching total amount:', err);
//     });
//   }, []);

//   return (
//     <div className="p-4">
//       <h3 className="text-primary">Total Bill Amount</h3>
//       <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
//     </div>
//   );
// };

// export default TotalAmount;

import React, { useState, useEffect } from "react";
import BillingService from "../BillingService";
import Swal from "sweetalert2";

const TotalAmount = () => {
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    BillingService.getAllbills()
      .then((res) => {
        const total = res.data.reduce(
          (sum, bill) => sum + bill.total_amount,
          0,
        );
        setTotalAmount(total);
        setLoading(false);

        Swal.fire({
          title: "💰 Total Revenue Summary",
          html: `<h3 style="color:#198754;">₹ ${total.toLocaleString()}</h3>`,
          icon: "info",
          confirmButtonText: "Great!",
        });
      })
      .catch((err) => {
        console.error("Error fetching total amount:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div
        className="card shadow-lg border-0 rounded-4 text-center p-5 animate-card"
        style={{
          maxWidth: "420px",
          width: "100%",
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
          color: "#fff",
        }}
      >
        {/* ICON */}
        <div
          className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4 animate-icon"
          style={{
            width: "90px",
            height: "90px",
            background: "rgba(255,255,255,0.2)",
            fontSize: "42px",
          }}
        >
          💳
        </div>

        {/* TITLE */}
        <h5 className="text-uppercase opacity-75 mb-2">Total Bill Amount</h5>

        {/* AMOUNT */}
        {loading ? (
          <div className="spinner-border text-light mt-3"></div>
        ) : (
          <h1 className="fw-bold mt-2 animate-amount">
            ₹ {totalAmount.toLocaleString()}
          </h1>
        )}

        <p className="opacity-75 mt-3">
          Combined revenue from all generated bills
        </p>
      </div>

      {/* 🔥 Animations */}
      <style>{`
        .animate-card {
          animation: fadeSlideUp 0.8s ease-in-out;
        }

        .animate-icon {
          animation: pulse 2s infinite;
        }

        .animate-amount {
          animation: glow 1.5s ease-in-out infinite alternate;
        }

        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes glow {
          from {
            text-shadow: 0 0 10px rgba(255,255,255,0.4);
          }
          to {
            text-shadow: 0 0 20px rgba(255,255,255,0.8);
          }
        }
      `}</style>
    </div>
  );
};

export default TotalAmount;
