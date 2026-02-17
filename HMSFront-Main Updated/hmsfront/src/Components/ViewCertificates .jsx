// import React, { useEffect, useState } from "react";
// import PatientsService from "../PatientsService";
// import Swal from "sweetalert2";

// const ViewCertificates = () => {
//   const [certificates, setCertificates] = useState([]);

//   useEffect(() => {
//     PatientsService.getCertificate()
//       .then((res) => {
//         setCertificates(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching certificates:", err);
//         Swal.fire("Error", "Could not load certificates", "error");
//       });
//   }, []);

//   const handlePrint = (certificate) => {
//     const content = `
//       <div style="padding: 20px; font-family: Arial, sans-serif;">
//         <h2 style="text-align:center;">🏥 Life_Line Hospital</h2>
//         <h3 style="text-align:center; text-decoration: underline;">Medical Certificate</h3>
//         <p>This is to certify that <strong>${certificate.patientName}</strong>, born on <strong>${certificate.dob}</strong>, Gender: <strong>${certificate.gender}</strong>, Marital Status: <strong>${certificate.maritalStatus}</strong>, Address: <strong>${certificate.address}</strong>, Email: <strong>${certificate.email}</strong>, Mobile: <strong>${certificate.mobileNumber}</strong>, has been under medical care for <strong>${certificate.reason}</strong>.</p>
//         <p>They were advised rest from <strong>${certificate.startDate}</strong> to <strong>${certificate.endDate}</strong>.</p>
//         ${certificate.notes ? `<p><strong>Remarks:</strong> ${certificate.notes}</p>` : ""}
//         <p>Issued on: <strong>${certificate.startDate}</strong></p>
//         <div style="margin-top: 40px;">
//           <p>Signature: ______________________</p>
//         </div>
//       </div>
//     `;

//     const printWindow = window.open("", "_blank");
//     printWindow.document.write(content);
//     printWindow.document.close();
//     printWindow.print();
//   };

//   return (
//     <div className="container mt-4">
//       <h2 className="mb-4 text-center">All Medical Certificates</h2>
//       {certificates.length === 0 ? (
//         <p className="text-center">No certificates found.</p>
//       ) : (
//         <table className="table table-bordered">
//           <thead>
//             <tr>
//               <th>Patient Name</th>
//               <th>DOB</th>
//               <th>Gender</th>

//               <th>From - To</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {certificates.map((cert) => (
//               <tr key={cert.id}>
//                 <td>{cert.patientName}</td>
//                 <td>{cert.dob}</td>
//                 <td>{cert.gender}</td>
//                 <td>{cert.startDate} to {cert.endDate}</td>
//                 <td>
//                   <button
//                     className="btn btn-sm btn-primary"
//                     onClick={() => handlePrint(cert)}
//                   >
//                     Print PDF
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

// export default ViewCertificates;

import React, { useEffect, useState } from "react";
import PatientsService from "../PatientsService";
import Swal from "sweetalert2";

const ViewCertificates = () => {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    PatientsService.getCertificate()
      .then((res) => setCertificates(res.data))
      .catch(() => {
        Swal.fire("Error", "Could not load certificates", "error");
      });
  }, []);

  const handlePrint = (certificate) => {
    const content = `
      <div style="padding:30px;font-family:Arial">
        <h2 style="text-align:center;">🏥 Lifeline Hospital</h2>
        <h3 style="text-align:center;text-decoration:underline;">Medical Certificate</h3>
        <p>
          This is to certify that <b>${certificate.patientName}</b>,
          DOB <b>${certificate.dob}</b>, Gender <b>${certificate.gender}</b>,
          was under medical care for <b>${certificate.reason}</b>.
        </p>
        <p>
          Rest advised from <b>${certificate.startDate}</b> to
          <b>${certificate.endDate}</b>.
        </p>
        ${certificate.notes ? `<p><b>Remarks:</b> ${certificate.notes}</p>` : ""}
        <p style="margin-top:40px;">Signature: ____________________</p>
      </div>
    `;

    const win = window.open("", "_blank");
    win.document.write(content);
    win.document.close();
    win.print();
  };

  return (
    <div className="container-fluid px-4 py-4">
      {/* ===== HEADER ===== */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0">Medical Certificates</h4>
          <small className="text-muted">
            Hospital issued medical documents
          </small>
        </div>
        <div className="badge bg-primary fs-6 px-3 py-2">
          Total: {certificates.length}
        </div>
      </div>

      {/* ===== EMPTY STATE ===== */}
      {certificates.length === 0 && (
        <div className="text-center py-5 border rounded-3 bg-light">
          <h5>No Certificates Found</h5>
          <p className="text-muted">
            Medical certificates will appear here once issued
          </p>
        </div>
      )}

      {/* ===== CERTIFICATE CARDS ===== */}
      <div className="row g-4">
        {certificates.map((cert, index) => (
          <div className="col-xl-4 col-lg-6" key={cert.id || index}>
            <div className="border rounded-4 shadow-sm h-100 bg-white">
              {/* CARD HEADER */}
              <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-bold mb-0">{cert.patientName}</h6>
                  <small className="text-muted">DOB: {cert.dob}</small>
                </div>
                <span className="badge bg-success">
                  {cert.certificateType || "Medical"}
                </span>
              </div>

              {/* CARD BODY */}
              <div className="p-3">
                <p className="mb-2">
                  <strong>Gender:</strong> {cert.gender}
                </p>
                <p className="mb-2">
                  <strong>Duration:</strong>
                  <br />
                  {cert.startDate} → {cert.endDate}
                </p>
                <p className="text-muted small mb-0">Reason: {cert.reason}</p>
              </div>

              {/* CARD FOOTER */}
              <div className="p-3 border-top text-end">
                <button
                  className="btn btn-outline-primary btn-sm px-4"
                  onClick={() => handlePrint(cert)}
                >
                  🖨 Print Certificate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewCertificates;
