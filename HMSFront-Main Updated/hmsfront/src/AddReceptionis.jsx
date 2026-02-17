// import React, { useState } from "react";
// import ReceptionisService from "./ReceptionisService";
// import Swal from "sweetalert2"; // ✅ Import SweetAlert

// export default function AddReceptionis() {
//   const [receptionist, setReceptionist] = useState({
//     receptionisted_id: "",
//     name: "",
//     userName: "",
//     password: "",
//   });

//   const Universalhandler = (e) => {
//     setReceptionist((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const ShowReceptionis = (e) => {
//     e.preventDefault();

//     // Validate Name
//     if (!receptionist.name.trim()) {
//       Swal.fire("Validation Error", "Please enter Receptionist's name.", "warning");
//       return;
//     }
//     if (receptionist.name.charAt(0) !== receptionist.name.charAt(0).toUpperCase()) {
//       Swal.fire("Validation Error", "First letter of the name must be capitalized.", "warning");
//       return;
//     }

//     // Validate Username
//     if (!receptionist.userName.trim()) {
//       Swal.fire("Validation Error", "Please enter Receptionist's username.", "warning");
//       return;
//     }
//     if (receptionist.userName.charAt(0) !== receptionist.userName.charAt(0).toUpperCase()) {
//       Swal.fire("Validation Error", "First letter of username must be capitalized.", "warning");
//       return;
//     }

//     // Validate Password
//     if (!receptionist.password.trim()) {
//       Swal.fire("Validation Error", "Please enter Receptionist's password.", "warning");
//       return;
//     }
//     if (receptionist.password.length < 8) {
//       Swal.fire("Validation Error", "Password must be at least 8 characters long.", "warning");
//       return;
//     }

//     // Proceed to Create Receptionist if validation is successful
//     ReceptionisService.CreateReceptionis(receptionist)
//       .then((res) => {
//         // ✅ Show success alert
//         Swal.fire({
//           icon: "success",
//           title: "Success!",
//           text: "Receptionist added successfully.",
//           timer: 2000,
//           showConfirmButton: false,
//         });

//         // Clear form after success
//         setReceptionist({
//           receptionisted_id: "",
//           name: "",
//           userName: "",
//           password: "",
//         });
//       })
//       .catch((error) => {
//         // ❌ Show error alert
//         Swal.fire({
//           icon: "error",
//           title: "Error!",
//           text: error.response?.data || "Error adding receptionist.",
//         });
//       });
//   };

//   return (
//     <div className="container mt-4 d-flex justify-content-center">
//       <div className="card shadow-sm p-4" style={{ maxWidth: "600px", width: "100%" }}>
//         <h4 className="text-center mb-3 fw-semibold text-primary">➕ Add New Receptionist</h4>
//         <form onSubmit={ShowReceptionis}>
//           <div className="mb-3">
//             <label htmlFor="id">Receptionist ID</label>
//             <input
//               type="text"
//               name="receptionisted_id"
//               className="form-control form-control-sm"
//               value={receptionist.receptionisted_id}
//               onChange={Universalhandler}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="n">Receptionist Name</label>
//             <input
//               type="text"
//               name="name"
//               className="form-control form-control-sm"
//               value={receptionist.name}
//               onChange={Universalhandler}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="un">Receptionist Username</label>
//             <input
//               type="text"
//               name="userName"
//               className="form-control form-control-sm"
//               value={receptionist.userName}
//               onChange={Universalhandler}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="p">Receptionist Password</label>
//             <input
//               type="password"
//               name="password"
//               className="form-control form-control-sm"
//               value={receptionist.password}
//               onChange={Universalhandler}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-success w-100 py-2">
//             Add Receptionist
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import ReceptionisService from "./ReceptionisService";
import Swal from "sweetalert2";
import {
  FaIdBadge,
  FaUserTie,
  FaUserCircle,
  FaLock,
  FaUserPlus,
} from "react-icons/fa";

export default function AddReceptionis() {
  const [receptionist, setReceptionist] = useState({
    receptionisted_id: "",
    name: "",
    userName: "",
    password: "",
  });

  const Universalhandler = (e) => {
    setReceptionist((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const ShowReceptionis = (e) => {
    e.preventDefault();

    if (!receptionist.name.trim()) {
      Swal.fire(
        "Validation Error",
        "Please enter Receptionist's name.",
        "warning",
      );
      return;
    }
    if (
      receptionist.name.charAt(0) !== receptionist.name.charAt(0).toUpperCase()
    ) {
      Swal.fire(
        "Validation Error",
        "First letter of the name must be capitalized.",
        "warning",
      );
      return;
    }
    if (!receptionist.userName.trim()) {
      Swal.fire(
        "Validation Error",
        "Please enter Receptionist's username.",
        "warning",
      );
      return;
    }
    if (
      receptionist.userName.charAt(0) !==
      receptionist.userName.charAt(0).toUpperCase()
    ) {
      Swal.fire(
        "Validation Error",
        "First letter of username must be capitalized.",
        "warning",
      );
      return;
    }
    if (!receptionist.password.trim()) {
      Swal.fire(
        "Validation Error",
        "Please enter Receptionist's password.",
        "warning",
      );
      return;
    }
    if (receptionist.password.length < 8) {
      Swal.fire(
        "Validation Error",
        "Password must be at least 8 characters long.",
        "warning",
      );
      return;
    }

    ReceptionisService.CreateReceptionis(receptionist)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Receptionist Added",
          text: "New receptionist registered successfully",
          timer: 2000,
          showConfirmButton: false,
        });

        setReceptionist({
          receptionisted_id: "",
          name: "",
          userName: "",
          password: "",
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: error.response?.data || "Error adding receptionist.",
        });
      });
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center px-3"
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.12), rgba(32,201,151,0.12))",
      }}
    >
      <div
        className="card border-0 shadow-lg rounded-4 p-4"
        style={{ maxWidth: "520px", width: "100%" }}
      >
        {/* HEADER */}
        <div className="text-center mb-4">
          <div
            className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center mb-3"
            style={{ width: 64, height: 64 }}
          >
            <FaUserPlus size={28} />
          </div>
          <h4 className="fw-bold text-primary mb-1">Add Receptionist</h4>
          <small className="text-muted">
            Register front-desk staff securely
          </small>
        </div>

        {/* FORM */}
        <form onSubmit={ShowReceptionis} className="row g-3">
          <div className="col-12">
            <label className="form-label fw-semibold">
              <FaIdBadge className="me-2 text-primary" />
              Receptionist ID
            </label>
            <input
              type="text"
              name="receptionisted_id"
              className="form-control rounded-pill px-3"
              value={receptionist.receptionisted_id}
              onChange={Universalhandler}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">
              <FaUserTie className="me-2 text-success" />
              Full Name
            </label>
            <input
              type="text"
              name="name"
              className="form-control rounded-pill px-3"
              value={receptionist.name}
              onChange={Universalhandler}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">
              <FaUserCircle className="me-2 text-info" />
              Username
            </label>
            <input
              type="text"
              name="userName"
              className="form-control rounded-pill px-3"
              value={receptionist.userName}
              onChange={Universalhandler}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">
              <FaLock className="me-2 text-danger" />
              Password
            </label>
            <input
              type="password"
              name="password"
              className="form-control rounded-pill px-3"
              value={receptionist.password}
              onChange={Universalhandler}
              required
            />
            <small className="text-muted ms-2">Minimum 8 characters</small>
          </div>

          <div className="col-12 mt-3">
            <button
              type="submit"
              className="btn btn-success w-100 rounded-pill py-2 fw-semibold"
            >
              <FaUserPlus className="me-2" />
              Create Receptionist
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
