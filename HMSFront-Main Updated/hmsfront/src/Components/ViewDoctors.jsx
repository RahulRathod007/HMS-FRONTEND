// import React, { useEffect, useState } from "react";
// import DoctorsService from "../DoctorsService";
// import Swal from "sweetalert2";
// import UpdateDoctor from "./UpdateDoctor";

// const ViewDoctors = () => {
//   const [doctors, setDoctors] = useState([]);
//   const [searchText, setSearchText] = useState("");
//   const [editMode, setEditMode] = useState(false);
//   const [currentDoctor, setCurrentDoctor] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const doctorsPerPage = 5;

//   useEffect(() => {
//     fetchAllDoctors();
//   }, []);

//   const fetchAllDoctors = () => {
//     DoctorsService.getDoctors()
//       .then((res) => setDoctors(res.data))
//       .catch(() => setDoctors([]));
//   };

//   const filteredDoctors = searchText.trim()
//     ? doctors.filter((doc) =>
//         doc.name.toLowerCase().includes(searchText.toLowerCase()),
//       )
//     : doctors;

//   const paginatedDoctors = filteredDoctors.slice(
//     (currentPage - 1) * doctorsPerPage,
//     currentPage * doctorsPerPage,
//   );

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
//         DoctorsService.deleteDoctor(id)
//           .then(() => {
//             Swal.fire("Deleted!", "Doctor has been deleted.", "success");
//             fetchAllDoctors();
//           })
//           .catch(() => Swal.fire("Failed!", "Something went wrong.", "error"));
//       }
//     });
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-lg p-4">
//         <h3 className="text-center text-primary mb-3">Doctors Record</h3>

//         <input
//           type="text"
//           className="form-control mb-3"
//           placeholder="Search doctor by name..."
//           value={searchText}
//           onChange={(e) => setSearchText(e.target.value)}
//         />

//         <div className="table-responsive">
//           <table className="table table-hover">
//             <thead className="table-info">
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Specialization</th>
//                 <th>Contact</th>
//                 <th>Delete</th>
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedDoctors.length > 0 ? (
//                 paginatedDoctors.map((doc, index) => (
//                   <tr key={index}>
//                     <td>{doc.doctorid}</td>
//                     <td>{doc.name}</td>
//                     <td>{doc.specialization}</td>
//                     <td>{doc.contact}</td>
//                     <td>
//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(doc.doctorid)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" className="text-center">
//                     No doctors found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="d-flex justify-content-between mt-3">
//           <button
//             className="btn btn-primary"
//             onClick={() => setCurrentPage(currentPage - 1)}
//             disabled={currentPage === 1}
//           >
//             Previous
//           </button>
//           <span>Page {currentPage}</span>
//           <button
//             className="btn btn-primary"
//             onClick={() => setCurrentPage(currentPage + 1)}
//             disabled={currentPage * doctorsPerPage >= filteredDoctors.length}
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDoctors;

import React, { useEffect, useState } from "react";
import DoctorsService from "../DoctorsService";
import Swal from "sweetalert2";
import UpdateDoctor from "./UpdateDoctor";
import { FaSearch, FaTrashAlt, FaEdit, FaUserMd } from "react-icons/fa";

const ViewDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 5;

  useEffect(() => {
    fetchAllDoctors();
  }, []);

  const fetchAllDoctors = () => {
    DoctorsService.getDoctors()
      .then((res) => setDoctors(res.data))
      .catch(() => setDoctors([]));
  };

  const filteredDoctors = searchText.trim()
    ? doctors.filter((doc) =>
        doc.name.toLowerCase().includes(searchText.toLowerCase()),
      )
    : doctors;

  const paginatedDoctors = filteredDoctors.slice(
    (currentPage - 1) * doctorsPerPage,
    currentPage * doctorsPerPage,
  );

  /* ===== DELETE ===== */
  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Doctor?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        DoctorsService.deleteDoctor(id)
          .then(() => {
            Swal.fire("Deleted!", "Doctor removed successfully.", "success");
            fetchAllDoctors();
          })
          .catch(() => Swal.fire("Error", "Something went wrong.", "error"));
      }
    });
  };

  /* ===== UPDATE ===== */
  const handleEdit = (doctor) => {
    setCurrentDoctor(doctor);
    setEditMode(true);
  };

  const handleUpdateSave = (updatedDoctor) => {
    DoctorsService.updateDoctor(updatedDoctor.doctorid, updatedDoctor)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Updated",
          text: "Doctor updated successfully",
          timer: 1500,
          showConfirmButton: false,
        });
        fetchAllDoctors();
        setEditMode(false);
        setCurrentDoctor(null);
      })
      .catch(() => Swal.fire("Error", "Failed to update doctor", "error"));
  };

  return (
    <div className="container-fluid px-4 mt-4">
      {/* ===== HEADER ===== */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold">
            <FaUserMd className="me-2 text-primary" />
            Doctors Management
          </h4>
          <small className="text-muted">
            Manage hospital doctors & specializations
          </small>
        </div>

        <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
          Total Doctors: {filteredDoctors.length}
        </span>
      </div>

      {/* ===== SEARCH ===== */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search doctor by name..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Contact</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDoctors.length > 0 ? (
                paginatedDoctors.map((doc) => (
                  <tr key={doc.doctorid}>
                    <td>{doc.doctorid}</td>
                    <td className="fw-semibold">{doc.name}</td>
                    <td>
                      <span className="badge bg-info-subtle text-info">
                        {doc.specialization}
                      </span>
                    </td>
                    <td>{doc.contact}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-outline-primary btn-sm me-2"
                        onClick={() => handleEdit(doc)}
                      >
                        <FaEdit className="me-1" />
                        Update
                      </button>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDelete(doc.doctorid)}
                      >
                        <FaTrashAlt className="me-1" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No doctors found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ===== PAGINATION ===== */}
        <div className="card-footer bg-white border-0 d-flex justify-content-between">
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>

          <span className="small text-muted">Page {currentPage}</span>

          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage * doctorsPerPage >= filteredDoctors.length}
          >
            Next →
          </button>
        </div>
      </div>

      {/* ===== UPDATE FORM ===== */}
      {editMode && currentDoctor && (
        <UpdateDoctor
          doctor={currentDoctor}
          onUpdate={handleUpdateSave}
          onCancel={() => setEditMode(false)}
        />
      )}
    </div>
  );
};

export default ViewDoctors;
