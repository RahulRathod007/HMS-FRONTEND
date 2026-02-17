// import React, { useEffect, useState } from "react";
// import PatientsService from "../PatientsService";
// import UpdatePatient from "./UpdatePatient";
// import Swal from "sweetalert2";

// const ViewPatients = () => {
//   const [patients, setPatients] = useState([]);
//   const [searchText, setSearchText] = useState("");
//   const [editMode, setEditMode] = useState(false);
//   const [currentPatient, setCurrentPatient] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [patientsPerPage] = useState(5); // Show 10 patients per page

//   useEffect(() => {
//     fetchAllPatients();
//   }, []);

//   useEffect(() => {
//     if (searchText.trim() === "") {
//       fetchAllPatients();
//     } else {
//       const timer = setTimeout(() => {
//         PatientsService.SearchPatients(searchText)
//           .then((res) => setPatients(res.data))
//           .catch((err) => {
//             console.error("Search error:", err);
//             setPatients([]);
//           });
//       }, 500);

//       return () => clearTimeout(timer);
//     }
//   }, [searchText]);

//   const fetchAllPatients = () => {
//     PatientsService.getPatients()
//       .then((res) => {
//         setPatients(res.data);
//         console.log("Fetched patients:", res.data);
//       })
//       .catch((err) => {
//         console.error("Fetch error:", err);
//         setPatients([]);
//       });
//   };

//   // Pagination logic
//   const indexOfLastPatient = currentPage * patientsPerPage;
//   const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
//   const currentPatients = patients.slice(indexOfFirstPatient, indexOfLastPatient);

//   // Change page
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Handle Delete
//   const handleDelete = (id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         PatientsService.deletepatients(id)
//           .then(() => {
//             Swal.fire({
//               title: "Deleted!",
//               text: "Patient has been deleted.",
//               icon: "success",
//             });
//             fetchAllPatients();
//           })
//           .catch(() => {
//             Swal.fire({
//               title: "Failed!",
//               text: "Something went wrong while deleting.",
//               icon: "error",
//             });
//           });
//       }
//     });
//   };

//   const handleEdit = (patient) => {
//     setCurrentPatient(patient);
//     setEditMode(true);
//   };

//   const handleUpdateSave = (updatedPatient) => {
//     PatientsService.updatePatient(updatedPatient.patientId, updatedPatient)
//       .then(() => {
//         Swal.fire({
//           title: "Updated!",
//           text: "Patient has been updated successfully.",
//           icon: "success",
//           showConfirmButton: false,
//           timer: 1500,
//           position: "center",
//           didOpen: (popup) => {
//             popup.setAttribute("draggable", "true");
//           },
//         });
//         fetchAllPatients();
//         setEditMode(false);
//         setCurrentPatient(null);
//       })
//       .catch((err) => {
//         console.error("Update failed:", err);
//         alert("Failed to update patient");
//       });
//   };

//   // Calculate total pages
//   const totalPages = Math.ceil(patients.length / patientsPerPage);

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-lg p-4">
//         <h3 className="text-center text-primary mb-3">Patients Record</h3>

//         {/* Search */}
//         <div className="mb-3">
//           <input
//             type="text"
//             className="form-control form-control-sm"
//             placeholder="Search patient by name..."
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//           />
//         </div>

//         {/* Table */}
//         <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
//           <table className="table table-hover table-striped table-bordered">
//             <thead className="table-success sticky-top">
//               <tr>
//                 <th>Patient ID</th>
//                 <th>Name</th>
//                 <th>DOB</th>
//                 <th>Gender</th>
//                 <th>Marital Status</th>
//                 <th>Address</th>
//                 <th>Email</th>
//                 <th>Whatsapp</th>
//                 <th>Mobile</th>
//                 <th>Delete</th>
//                 <th>Update</th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentPatients.length > 0 ? (
//                 currentPatients.map((patient, index) => (
//                   <tr key={index}>
//                     <td>{patient.patientId}</td>
//                     <td>{patient.name}</td>
//                     <td>{patient.dob}</td>
//                     <td>{patient.gender}</td>
//                     <td>{patient.maritalstatus}</td>
//                     <td>{patient.address}</td>
//                     <td>{patient.email}</td>
//                     <td>{patient.wpnumber}</td>
//                     <td>{patient.mobailenumber}</td>
//                     <td>
//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(patient.patientId)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                     <td>
//                       <button
//                         className="btn btn-warning btn-sm"
//                         onClick={() => handleEdit(patient)}
//                       >
//                         Update
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="11" className="text-center">
//                     No patients found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination Controls */}
//         <div className="d-flex justify-content-center">
//           <ul className="pagination">
//             {/* Previous Page Button */}
//             <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//               <button
//                 className="page-link"
//                 onClick={() => paginate(currentPage - 1)}
//                 disabled={currentPage === 1}
//               >
//                 Previous
//               </button>
//             </li>

//             {/* Page Number Buttons */}
//             {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
//               <li
//                 key={pageNumber}
//                 className={`page-item ${currentPage === pageNumber ? "active" : ""}`}
//               >
//                 <button
//                   className="page-link"
//                   onClick={() => paginate(pageNumber)}
//                 >
//                   {pageNumber}
//                 </button>
//               </li>
//             ))}

//             {/* Next Page Button */}
//             <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
//               <button
//                 className="page-link"
//                 onClick={() => paginate(currentPage + 1)}
//                 disabled={currentPage === totalPages}
//               >
//                 Next
//               </button>
//             </li>
//           </ul>
//         </div>

//         {/* Update section */}
//         {editMode && currentPatient && (
//           <UpdatePatient
//             patient={currentPatient}
//             onUpdate={handleUpdateSave}
//             onCancel={() => setEditMode(false)}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default ViewPatients;

import React, { useEffect, useState } from "react";
import PatientsService from "../PatientsService";
import UpdatePatient from "./UpdatePatient";
import Swal from "sweetalert2";

const ViewPatients = () => {
  const [patients, setPatients] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [currentPatient, setCurrentPatient] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [patientsPerPage] = useState(5);

  useEffect(() => {
    fetchAllPatients();
  }, []);

  useEffect(() => {
    if (searchText.trim() === "") {
      fetchAllPatients();
    } else {
      const timer = setTimeout(() => {
        PatientsService.SearchPatients(searchText)
          .then((res) => setPatients(res.data))
          .catch(() => setPatients([]));
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [searchText]);

  const fetchAllPatients = () => {
    PatientsService.getPatients()
      .then((res) => setPatients(res.data))
      .catch(() => setPatients([]));
  };

  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = patients.slice(
    indexOfFirstPatient,
    indexOfLastPatient,
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Patient?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        PatientsService.deletepatients(id).then(() => {
          Swal.fire("Deleted", "Patient removed successfully", "success");
          fetchAllPatients();
        });
      }
    });
  };

  const handleEdit = (patient) => {
    setCurrentPatient(patient);
    setEditMode(true);
  };

  const handleUpdateSave = (updatedPatient) => {
    PatientsService.updatePatient(
      updatedPatient.patientId,
      updatedPatient,
    ).then(() => {
      Swal.fire({
        icon: "success",
        title: "Updated Successfully",
        timer: 1500,
        showConfirmButton: false,
      });
      fetchAllPatients();
      setEditMode(false);
      setCurrentPatient(null);
    });
  };

  const totalPages = Math.ceil(patients.length / patientsPerPage);

  return (
    <div className="container-fluid px-4 py-4">
      {/* ===== HEADER BAR ===== */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Patient Management</h4>
          <small className="text-muted">
            View, update and manage patient records
          </small>
        </div>

        <div style={{ width: "280px" }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search patient..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
      </div>

      {/* ===== TABLE CARD ===== */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="bg-light">
              <tr className="text-muted small text-uppercase">
                <th>ID</th>
                <th>Name</th>
                <th>DOB</th>
                <th>Gender</th>
                <th>Status</th>
                <th>Contact</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentPatients.length > 0 ? (
                currentPatients.map((patient) => (
                  <tr key={patient.patientId}>
                    <td className="fw-semibold">{patient.patientId}</td>
                    <td>
                      <div className="fw-medium">{patient.name}</div>
                      <small className="text-muted">{patient.email}</small>
                    </td>
                    <td>{patient.dob}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.maritalstatus}</td>
                    <td>{patient.mobailenumber}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-outline-warning btn-sm me-2"
                        onClick={() => handleEdit(patient)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDelete(patient.patientId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No patient records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ===== PAGINATION ===== */}
        <div className="d-flex justify-content-between align-items-center p-3 border-top">
          <small className="text-muted">
            Page {currentPage} of {totalPages}
          </small>

          <ul className="pagination mb-0">
            <li className={`page-item ${currentPage === 1 && "disabled"}`}>
              <button
                className="page-link"
                onClick={() => paginate(currentPage - 1)}
              >
                Previous
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <li
                key={num}
                className={`page-item ${currentPage === num && "active"}`}
              >
                <button className="page-link" onClick={() => paginate(num)}>
                  {num}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === totalPages && "disabled"
              }`}
            >
              <button
                className="page-link"
                onClick={() => paginate(currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* ===== EDIT PANEL ===== */}
      {editMode && currentPatient && (
        <UpdatePatient
          patient={currentPatient}
          onUpdate={handleUpdateSave}
          onCancel={() => setEditMode(false)}
        />
      )}
    </div>
  );
};

export default ViewPatients;
