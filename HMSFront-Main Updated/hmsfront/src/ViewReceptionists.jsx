// import React, { useEffect, useState } from "react";
// import Swal from "sweetalert2";
// import ReceptionisService from "./ReceptionisService";
// import UpdateReceptionist from "./Components/UpdateReceptionists"; // Make sure path is correct

// export default function ViewReceptionists() {
//   const [receptionists, setReceptionists] = useState([]);
//   const [searchText, setSearchText] = useState("");
//   const [editMode, setEditMode] = useState(false);
//   const [currentReceptionist, setCurrentReceptionist] = useState(null);

//   const fetchAllReceptionists = () => {
//     ReceptionisService.getReceptionis()
//       .then((res) => setReceptionists(res.data))
//       .catch(() => setReceptionists([]));
//   };

//   useEffect(() => {
//     fetchAllReceptionists();
//   }, []);

//   useEffect(() => {
//     if (searchText.trim() === "") {
//       fetchAllReceptionists();
//     } else {
//       const timer = setTimeout(() => {
//         ReceptionisService.searchReceptionis(searchText)
//           .then((res) => setReceptionists(res.data))
//           .catch(() => setReceptionists([]));
//       }, 500);

//       return () => clearTimeout(timer);
//     }
//   }, [searchText]);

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
//         ReceptionisService.deleteReceptionis(id)
//           .then(() => {
//             Swal.fire("Deleted!", "Receptionist has been deleted.", "success");
//             fetchAllReceptionists();
//           })
//           .catch(() => {
//             Swal.fire("Failed!", "Error deleting receptionist.", "error");
//           });
//       }
//     });
//   };

//   const handleUpdateClick = (receptionist) => {
//     setCurrentReceptionist(receptionist);
//     setEditMode(true);
//   };

//   const handleUpdate = async (updatedData) => {
//     await ReceptionisService.updateReceptionis(
//       updatedData.receptionisted_id,
//       updatedData
//     )
//       .then(() => {
//         fetchAllReceptionists();
//         setEditMode(false);
//       })
//       .catch((err) => console.error("Update failed", err));
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-sm p-4">
//         <h4 className="text-center text-primary fw-semibold mb-4">
//           👨‍💼 Receptionist Records
//         </h4>

//         <div className="mb-3">
//           <input
//             type="text"
//             className="form-control form-control-sm"
//             placeholder="Search receptionist by name..."
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//           />
//         </div>

//         <div className="table-responsive">
//           <table className="table table-bordered table-hover table-striped">
//             <thead className="table-info sticky-top">
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>User Name</th>
//                 <th>Password</th>
//                 <th>Delete</th>
//                 <th>Update</th>
//               </tr>
//             </thead>
//             <tbody>
//               {Array.isArray(receptionists) && receptionists.length > 0 ? (
//                 receptionists.map((r, i) => (
//                   <tr key={i}>
//                     <td>{r.receptionisted_id}</td>
//                     <td>{r.name}</td>
//                     <td>{r.userName}</td>
//                     <td>{r.password}</td>
//                     <td>
//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(r.receptionisted_id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                     <td>
//                       <button
//                         className="btn btn-warning btn-sm"
//                         onClick={() => handleUpdateClick(r)}
//                       >
//                         Update
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" className="text-center text-muted">
//                     No receptionists found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {editMode && currentReceptionist && (
//           <UpdateReceptionist
//             receptionist={currentReceptionist}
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
import ReceptionisService from "./ReceptionisService";
import UpdateReceptionist from "./Components/UpdateReceptionists";
import { FaSearch, FaTrash, FaEdit, FaUserTie } from "react-icons/fa";

export default function ViewReceptionists() {
  const [receptionists, setReceptionists] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [currentReceptionist, setCurrentReceptionist] = useState(null);

  const fetchAllReceptionists = () => {
    ReceptionisService.getReceptionis()
      .then((res) => setReceptionists(res.data))
      .catch(() => setReceptionists([]));
  };

  useEffect(() => {
    fetchAllReceptionists();
  }, []);

  useEffect(() => {
    if (searchText.trim() === "") {
      fetchAllReceptionists();
    } else {
      const timer = setTimeout(() => {
        ReceptionisService.searchReceptionis(searchText)
          .then((res) => setReceptionists(res.data))
          .catch(() => setReceptionists([]));
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [searchText]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Receptionist?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        ReceptionisService.deleteReceptionis(id)
          .then(() => {
            Swal.fire("Deleted", "Receptionist removed", "success");
            fetchAllReceptionists();
          })
          .catch(() => Swal.fire("Error", "Delete failed", "error"));
      }
    });
  };

  const handleUpdateClick = (receptionist) => {
    setCurrentReceptionist(receptionist);
    setEditMode(true);
  };

  const handleUpdate = async (updatedData) => {
    await ReceptionisService.updateReceptionis(
      updatedData.receptionisted_id,
      updatedData,
    )
      .then(() => {
        fetchAllReceptionists();
        setEditMode(false);
      })
      .catch((err) => console.error("Update failed", err));
  };

  return (
    <div
      className="min-vh-100 px-3 py-4"
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.06), rgba(25,135,84,0.06))",
      }}
    >
      <div className="container-fluid">
        {/* ===== HEADER ===== */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <h4 className="fw-bold text-primary mb-1">
              <FaUserTie className="me-2" />
              Receptionist Management
            </h4>
            <small className="text-muted">
              Manage front desk staff accounts
            </small>
          </div>

          <div className="position-relative" style={{ maxWidth: 260 }}>
            <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            <input
              type="text"
              className="form-control rounded-pill ps-5"
              placeholder="Search receptionist..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>

        {/* ===== DESKTOP TABLE ===== */}
        <div className="d-none d-md-block">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Password</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {receptionists.length > 0 ? (
                    receptionists.map((r, i) => (
                      <tr key={i}>
                        <td className="fw-semibold">#{r.receptionisted_id}</td>
                        <td>{r.name}</td>
                        <td>{r.userName}</td>
                        <td className="text-muted">{r.password}</td>
                        <td className="text-center">
                          <button
                            className="btn btn-outline-warning btn-sm me-2"
                            onClick={() => handleUpdateClick(r)}
                          >
                            <FaEdit />
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(r.receptionisted_id)}
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">
                        No receptionists found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ===== MOBILE CARD VIEW ===== */}
        <div className="row g-3 d-md-none">
          {receptionists.map((r, i) => (
            <div className="col-12" key={i}>
              <div className="card shadow-sm border-0 rounded-4 p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-bold mb-1">{r.name}</h6>
                    <small className="text-muted">
                      ID: {r.receptionisted_id}
                    </small>
                  </div>
                  <FaUserTie className="text-primary fs-4" />
                </div>

                <hr />

                <p className="mb-1">
                  <strong>Username:</strong> {r.userName}
                </p>
                <p className="mb-3">
                  <strong>Password:</strong> {r.password}
                </p>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-warning btn-sm w-50"
                    onClick={() => handleUpdateClick(r)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-danger btn-sm w-50"
                    onClick={() => handleDelete(r.receptionisted_id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== UPDATE DRAWER ===== */}
        {editMode && currentReceptionist && (
          <UpdateReceptionist
            receptionist={currentReceptionist}
            onUpdate={handleUpdate}
            onCancel={() => setEditMode(false)}
          />
        )}
      </div>
    </div>
  );
}
