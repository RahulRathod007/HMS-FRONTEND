// import React, { useEffect, useState } from "react";
// import Swal from "sweetalert2";
// import PharmacyService from "../Pages/PharmacyService";
// import UpdatePharmacy from "./UpdatePharmacy";

// export default function ViewPharmacy() {
//   const [medicines, setMedicines] = useState([]);
//   const [searchText, setSearchText] = useState("");
//   const [editMode, setEditMode] = useState(false);
//   const [currentMedicine, setCurrentMedicine] = useState(null);

//   const fetchAllMedicines = () => {
//     PharmacyService.getPharmacy()
//       .then((res) => setMedicines(res.data))
//       .catch(() => setMedicines([]));
//   };

//   useEffect(() => {
//     fetchAllMedicines();
//   }, []);

//   useEffect(() => {
//     if (searchText.trim() === "") {
//       fetchAllMedicines();
//     } else {
//       const timer = setTimeout(() => {
//         PharmacyService.SearchPharmacy(searchText)
//           .then((res) => setMedicines(res.data))
//           .catch(() => setMedicines([]));
//       }, 500);
//       return () => clearTimeout(timer);
//     }
//   }, [searchText]);

//   const handleDelete = (id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "This medicine will be deleted!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: "Yes, delete it!"
//     }).then((result) => {
//       if (result.isConfirmed) {
//         PharmacyService.deletePharmacy(id)
//           .then(() => {
//             Swal.fire("Deleted!", "Medicine has been deleted.", "success");
//             fetchAllMedicines();
//           })
//           .catch(() => {
//             Swal.fire("Failed!", "Error deleting medicine.", "error");
//           });
//       }
//     });
//   };

//   const handleUpdateClick = (medicine) => {
//     setCurrentMedicine(medicine);
//     setEditMode(true);
//   };

//   const handleUpdate = (updatedData) => {
//     PharmacyService.updatePharmacy(updatedData.medicine_id, updatedData)
//       .then(() => {
//         Swal.fire("Updated!", "Medicine updated successfully.", "success");
//         fetchAllMedicines();
//         setEditMode(false);
//       })
//       .catch(() => {
//         Swal.fire("Error", "Update failed!", "error");
//       });
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-sm p-4">
//         <h4 className="text-center text-primary mb-4 fw-semibold">💊 Pharmacy Inventory</h4>

//         <div className="mb-3">
//           <input
//             type="text"
//             className="form-control form-control-sm"
//             placeholder="Search medicine by name..."
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//           />
//         </div>

//         <div className="table-responsive">
//           <table className="table table-bordered table-striped table-hover">
//             <thead className="table-info sticky-top">
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Stock</th>
//                 <th>Price (₹)</th>
//                 <th>Symptoms</th>
//                 <th>Delete</th>
//                 <th>Update</th>
//               </tr>
//             </thead>
//             <tbody>
//               {Array.isArray(medicines) && medicines.length > 0 ? (
//                 medicines.map((med, index) => (
//                   <tr key={index}>
//                     <td>{med.medicine_id}</td>
//                     <td>{med.name}</td>
//                     <td>{med.stock}</td>
//                     <td>{med.price}</td>
//                     <td>{med.symptoms}</td>
//                     <td>
//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(med.medicine_id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                     <td>
//                       <button
//                         className="btn btn-warning btn-sm"
//                         onClick={() => handleUpdateClick(med)}
//                       >
//                         Update
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="text-center text-muted">No medicines found</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {editMode && currentMedicine && (
//           <UpdatePharmacy
//             medicine={currentMedicine}
//             onUpdate={handleUpdate}
//             onCancel={() => setEditMode(false)}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import PharmacyService from "../Pages/PharmacyService";
import UpdatePharmacy from "./UpdatePharmacy";
import { FaPills, FaTrashAlt, FaEdit, FaSearch } from "react-icons/fa";

export default function ViewPharmacy() {
  const [medicines, setMedicines] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [currentMedicine, setCurrentMedicine] = useState(null);

  const fetchAllMedicines = () => {
    PharmacyService.getPharmacy()
      .then((res) => setMedicines(res.data))
      .catch(() => setMedicines([]));
  };

  useEffect(() => {
    fetchAllMedicines();
  }, []);

  useEffect(() => {
    if (searchText.trim() === "") {
      fetchAllMedicines();
    } else {
      const timer = setTimeout(() => {
        PharmacyService.SearchPharmacy(searchText)
          .then((res) => setMedicines(res.data))
          .catch(() => setMedicines([]));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [searchText]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Medicine?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        PharmacyService.deletePharmacy(id)
          .then(() => {
            Swal.fire("Deleted!", "Medicine removed.", "success");
            fetchAllMedicines();
          })
          .catch(() => Swal.fire("Error", "Delete failed", "error"));
      }
    });
  };

  const handleUpdateClick = (medicine) => {
    setCurrentMedicine(medicine);
    setEditMode(true);
  };

  const handleUpdate = (updatedData) => {
    PharmacyService.updatePharmacy(updatedData.medicine_id, updatedData)
      .then(() => {
        Swal.fire("Updated", "Medicine updated successfully", "success");
        fetchAllMedicines();
        setEditMode(false);
      })
      .catch(() => Swal.fire("Error", "Update failed", "error"));
  };

  return (
    <div
      className="min-vh-100 py-4 px-3"
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.06), rgba(25,135,84,0.06))",
      }}
    >
      <div className="container-fluid">
        {/* ===== HEADER ===== */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h3 className="fw-bold text-primary mb-1">Pharmacy Inventory</h3>
            <small className="text-muted">
              Manage medicines, stock & pricing
            </small>
          </div>

          {/* SEARCH */}
          <div className="mt-3 mt-md-0" style={{ maxWidth: "320px" }}>
            <div className="input-group shadow-sm">
              <span className="input-group-text bg-white">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search medicine..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* ===== MEDICINE CARDS ===== */}
        <div className="row g-4">
          {Array.isArray(medicines) && medicines.length > 0 ? (
            medicines.map((med) => (
              <div key={med.medicine_id} className="col-xl-3 col-lg-4 col-md-6">
                <div className="card h-100 border-0 shadow-sm rounded-4 bg-body-tertiary">
                  <div className="card-body d-flex flex-column">
                    {/* ICON */}
                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center text-white"
                        style={{
                          width: "48px",
                          height: "48px",
                          background:
                            "linear-gradient(135deg, #0d6efd, #20c997)",
                        }}
                      >
                        <FaPills />
                      </div>
                      <div className="ms-3">
                        <h6 className="mb-0 fw-bold">{med.name}</h6>
                        <small className="text-muted">
                          ID: {med.medicine_id}
                        </small>
                      </div>
                    </div>

                    {/* DETAILS */}
                    <div className="mb-3">
                      <span className="badge bg-danger me-2">
                        Stock: {med.stock}
                      </span>
                      <span className="badge bg-success">₹ {med.price}</span>
                    </div>

                    <p className="text-muted small flex-grow-1">
                      <strong>Symptoms:</strong>{" "}
                      {med.symptoms || "Not specified"}
                    </p>

                    {/* ACTIONS */}
                    <div className="d-flex justify-content-between mt-3">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDelete(med.medicine_id)}
                      >
                        <FaTrashAlt className="me-1" />
                        Delete
                      </button>

                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => handleUpdateClick(med)}
                      >
                        <FaEdit className="me-1" />
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center text-muted mt-5">
              No medicines found
            </div>
          )}
        </div>

        {/* ===== UPDATE MODAL ===== */}
        {editMode && currentMedicine && (
          <UpdatePharmacy
            medicine={currentMedicine}
            onUpdate={handleUpdate}
            onCancel={() => setEditMode(false)}
          />
        )}
      </div>
    </div>
  );
}
