// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import PatientService from "../PatientsService";
// import PharmacyService from "../Pages/PharmacyService";
// import CheckupService from "../CheckupService";
// import TestService from "../Pages/TestService";
// import Swal from "sweetalert2";

// const ManagePatients = () => {
//   const [patients, setPatients] = useState([]);
//   const [search, setSearch] = useState("");
//   const [pharmacyList, setPharmacyList] = useState([]);
//   const [testList, setTestList] = useState([]);
//   const [expandedPatientId, setExpandedPatientId] = useState(null);
//   const [symptoms, setSymptoms] = useState("");
//   const [medicines, setMedicines] = useState([{ name: "", price: "", isCustom: false }]);
//   const [tests, setTests] = useState([{ name: "", fess: "", isCustom: false }]);
//   const [discount, setDiscount] = useState(0);

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;

//   const navigate = useNavigate();

//   useEffect(() => {
//     PatientService.getPatients()
//       .then((res) => setPatients(res.data))
//       .catch((err) => console.error("Error fetching patients:", err));

//     PharmacyService.getPharmacy()
//       .then((res) => setPharmacyList(res.data))
//       .catch((err) => console.error("Error fetching pharmacy:", err));

//     TestService.getAllTests()
//       .then((res) => setTestList(res.data))
//       .catch((err) => console.error("Error fetching tests:", err));
//   }, []);

//   const filteredPatients = patients.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
//   const displayedPatients = filteredPatients.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePageChange = (page) => {
//     if (page > 0 && page <= totalPages) setCurrentPage(page);
//   };

//   return (
//     <div className="container mt-4">
//       <h2 className="text-success text-center mb-4">Manage Patients</h2>

//       <input
//         type="text"
//         className="form-control mb-3"
//         placeholder="Search patient by name..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <table className="table table-bordered">
//         <thead className="table-info">
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>DOB</th>
//             <th>Mobile</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {displayedPatients.map((patient) => (
//             <tr key={patient.patientId}>
//               <td>{patient.patientId}</td>
//               <td>{patient.name}</td>
//               <td>{patient.dob}</td>
//               <td>{patient.mobailenumber}</td>
//               <td>
//                 <button
//                   className="btn btn-warning btn-sm me-2"
//                   onClick={() => navigate(`/update-patient/${patient.patientId}`)}
//                 >
//                   Update
//                 </button>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => PatientService.deletepatients(patient.patientId)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <nav>
//         <ul className="pagination justify-content-center">
//           <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//             <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>Previous</button>
//           </li>
//           {[...Array(totalPages)].map((_, index) => (
//             <li key={index} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
//               <button className="page-link" onClick={() => handlePageChange(index + 1)}>
//                 {index + 1}
//               </button>
//             </li>
//           ))}
//           <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
//             <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>Next</button>
//           </li>
//         </ul>
//       </nav>
//     </div>
//   );
// };

// export default ManagePatients;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PatientService from "../PatientsService";

const ManagePatients = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const navigate = useNavigate();

  useEffect(() => {
    PatientService.getPatients()
      .then((res) => setPatients(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const displayedPatients = filteredPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="container-fluid px-4 py-4">
      {/* ===== HEADER ===== */}
      <div
        className="rounded-4 p-4 mb-4 text-white shadow-lg"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        }}
      >
        <h2 className="fw-bold mb-1">Manage Patients</h2>
        <p className="opacity-75 mb-0">
          View, update and manage all registered patients
        </p>
      </div>

      {/* ===== TOOLBAR ===== */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-3">
        <div className="text-muted fw-semibold">
          Total Patients: {filteredPatients.length}
        </div>

        <input
          type="text"
          className="form-control shadow-sm"
          style={{ maxWidth: "280px" }}
          placeholder="Search by patient name..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* ===== TABLE CARD ===== */}
      <div
        className="card border-0 rounded-4 shadow-lg"
        style={{
          background: "rgba(255,255,255,0.96)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4">Patient</th>
                <th>DOB</th>
                <th>Mobile</th>
                <th className="text-end pe-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {displayedPatients.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-muted">
                    No patients found
                  </td>
                </tr>
              ) : (
                displayedPatients.map((patient) => (
                  <tr
                    key={patient.patientId}
                    className="patient-row"
                    style={{
                      transition: "all 0.2s ease",
                    }}
                  >
                    {/* PATIENT INFO */}
                    <td className="ps-4">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow"
                          style={{
                            width: "44px",
                            height: "44px",
                            background:
                              "linear-gradient(135deg,#20c997,#0d6efd)",
                          }}
                        >
                          {patient.name.charAt(0)}
                        </div>
                        <div>
                          <div className="fw-semibold">{patient.name}</div>
                          <small className="text-muted">
                            ID: {patient.patientId}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>{patient.dob}</td>
                    <td>{patient.mobailenumber}</td>

                    {/* ACTIONS */}
                    <td className="text-end pe-4">
                      <button
                        className="btn btn-outline-primary btn-sm me-2 px-3"
                        onClick={() =>
                          navigate(`/update-patient/${patient.patientId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-outline-danger btn-sm px-3"
                        onClick={() =>
                          PatientService.deletepatients(patient.patientId)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== PAGINATION ===== */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-end mt-4">
          <ul className="pagination pagination-sm shadow-sm">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Prev
              </button>
            </li>

            {[...Array(totalPages)].map((_, i) => (
              <li
                key={i}
                className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ManagePatients;
