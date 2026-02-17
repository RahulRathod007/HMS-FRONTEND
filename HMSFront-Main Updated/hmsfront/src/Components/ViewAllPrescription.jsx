// import React, { useEffect, useState } from 'react';
// import CheckupService from '../CheckupService';

// function ViewAllPrescription() {
//     const [prescriptions, setPrescriptions] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [prescriptionsPerPage] = useState(5);
//     const [searchQuery, setSearchQuery] = useState("");

//     useEffect(() => {
//         fetchPrescriptions();
//     }, []);

//     const fetchPrescriptions = async () => {
//         try {
//             const response = await CheckupService.ShowAllPerscription();
//             setPrescriptions(response.data);
//         } catch (error) {
//             console.error("Error fetching prescriptions:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const filteredPrescriptions = prescriptions.filter(pres =>
//         pres.patientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         pres.symptoms?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         pres.medicine?.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     const indexOfLastPrescription = currentPage * prescriptionsPerPage;
//     const indexOfFirstPrescription = indexOfLastPrescription - prescriptionsPerPage;
//     const currentPrescriptions = filteredPrescriptions.slice(indexOfFirstPrescription, indexOfLastPrescription);

//     const totalPages = Math.ceil(filteredPrescriptions.length / prescriptionsPerPage);

//     const paginate = (pageNumber) => {
//         if (pageNumber >= 1 && pageNumber <= totalPages) {
//             setCurrentPage(pageNumber);
//         }
//     };

//     return (
//         <div className="container mt-4">
//             <h2 className="mb-4">All Prescriptions</h2>
//             <input
//                 type="text"
//                 className="form-control mb-3"
//                 placeholder="Search by patient name, symptoms, or medicine"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//             />

//             {loading ? (
//                 <div className="text-center">
//                     <div className="spinner-border" role="status">
//                         <span className="visually-hidden">Loading...</span>
//                     </div>
//                 </div>
//             ) : (
//                 <>
//                     <table className="table table-bordered">
//                         <thead className="table-dark">
//                             <tr>
//                                 <th>ID</th>
//                                 <th>Patient Name</th>
//                                 <th>Symptoms</th>
//                                 <th>Medicine</th>
//                                 <th>Tests Suggested</th>
//                                 <th>Total Bill</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {currentPrescriptions.length > 0 ? (
//                                 currentPrescriptions.map((pres, index) => (
//                                     <tr key={index}>
//                                         <td>{pres.checkupid}</td>
//                                         <td>{pres.patientName}</td>
//                                         <td>{pres.symptoms}</td>
//                                         <td>{pres.medicine}</td>
//                                         <td>{pres.tests_suggested}</td>
//                                         <td>{pres.total_bill}</td>
//                                     </tr>
//                                 ))
//                             ) : (
//                                 <tr>
//                                     <td colSpan="6" className="text-center">No prescriptions found</td>
//                                 </tr>
//                             )}
//                         </tbody>
//                     </table>
//                     <nav className="d-flex justify-content-between align-items-center">
//                         <button className="btn btn-primary" onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
//                         <span>Page {currentPage} of {totalPages}</span>
//                         <button className="btn btn-primary" onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
//                     </nav>
//                 </>
//             )}
//         </div>
//     );
// }

// export default ViewAllPrescription;

import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  FaUserInjured,
  FaNotesMedical,
  FaPills,
  FaVials,
} from "react-icons/fa";

const ViewAllPrescription = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPrescriptions();
  }, []);

  const loadPrescriptions = async () => {
    try {
      setLoading(true);

      const res = await axios.get("/api/getAllprescription");

      console.log("PRESCRIPTION API RESPONSE:", res.data);

      // 🔥 SAFE DATA EXTRACTION (industry pattern)
      const list = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data?.prescriptions)
            ? res.data.prescriptions
            : [];

      setPrescriptions(list);
    } catch (err) {
      console.error(err);
      Swal.fire("Service Error", "Unable to load prescription data", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <h4 className="fw-bold text-primary mb-3">🧾 All Prescriptions</h4>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : (
        <div className="table-responsive shadow rounded">
          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>
                  <FaUserInjured /> Patient
                </th>
                <th>
                  <FaNotesMedical /> Symptoms
                </th>
                <th>
                  <FaPills /> Medicine
                </th>
                <th>
                  <FaVials /> Tests
                </th>
              </tr>
            </thead>

            <tbody>
              {prescriptions.length > 0 ? (
                prescriptions.map((p, i) => (
                  <tr key={p.checkupId || p.checkupid || i}>
                    <td>{p.checkupId || p.checkupid}</td>

                    {/* Handles ALL patient id variants */}
                    <td>
                      {p.patient_name || p.patientName || p.patient_id || "N/A"}
                    </td>

                    <td>{p.symptoms || "-"}</td>
                    <td>{p.medicine || "-"}</td>
                    <td>{p.tests_suggested || "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No prescriptions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewAllPrescription;
