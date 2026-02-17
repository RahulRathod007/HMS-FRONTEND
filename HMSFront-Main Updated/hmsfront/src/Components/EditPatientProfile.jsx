// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import PatientsService from "../PatientsService";

// const EditPatientsProfile = () => {
//     const [formData, setFormData] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const navigate = useNavigate();

//     useEffect(() => {
//         const storedUser = localStorage.getItem("user");
//         if (storedUser) {
//           try {
//             const user = JSON.parse(storedUser);
//             if (user.patient_id) {
//               setFormData(user);
//             } else {
//               console.warn("User found in localStorage but missing 'id'.", user);
//             }
//           } catch (e) {
//             console.error("Error parsing localStorage user:", e);
//           }
//         } else {
//           console.warn("No user found in localStorage.");
//         }
//         setLoading(false); // stop loading in all cases
//       }, []);
//       const handleBack = () => {
//         navigate("/user/dashboard");
//       };
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Construct cleaned object
//     const updatedData = {
//       patientId: formData.patient_id, // rename key for backend
//       name: formData.Name,
//       gender: formData.gender,
//       dob: formData.Dob,
//       maritalstatus: formData.maritalstatus || formData.maritalstatus, // fallback
//       address: formData.addresscd || "", // avoid sending null
//       email: formData.email,
//       wpnumber: formData.wpnumber,
//       mobailenumber: formData.mobailenumber,
//     };

//     try {
//       console.log("Sending updatedData:", updatedData);
//       await PatientsService.updatePatient(updatedData.patientId, updatedData);

//       localStorage.setItem("user", JSON.stringify(updatedData));

//       Swal.fire({
//         title: "Updated!",
//         text: "Profile updated successfully.",
//         icon: "success",
//         confirmButtonText: "OK",
//       }).then(() => {
//         navigate("/patient/dashboard");
//       });
//     } catch (error) {
//       console.error("Update error:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Something went wrong.",
//         icon: "error",
//         confirmButtonText: "Try Again",
//       });
//     }
//   };

//   const handleCancel = () => {
//     Swal.fire({
//       title: "Cancel Editing?",
//       text: "All unsaved changes will be lost.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, go back",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         navigate("/patient/dashboard");
//       }
//     });
//   };

//   if (loading) return <p>Loading...</p>;

//   if (!formData || !formData.patient_id) {
//     return (
//       <div className="container mt-4">
//         <div className="alert alert-warning">
//           No user data found. Please login or register again.
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <div className="card shadow p-4">
//         <h4 className="mb-4 text-primary">Edit Profile</h4>
//         <form onSubmit={handleSubmit} className="row g-3">

//           <div className="col-md-6">
//             <input
//               type="text"
//               className="form-control"
//               name="Name"
//               placeholder="Name"
//               value={formData.Name || ""}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="date"
//               className="form-control"
//               name="Dob"
//               value={formData.Dob ? formData.Dob.substring(0, 10) : ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="text"
//               className="form-control"
//               name="gender"
//               placeholder="Gender"
//               value={formData.gender || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="text"
//               className="form-control"
//               name="maritalstatus"
//               placeholder="Marital Status"
//               value={formData.maritalstatus || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="email"
//               className="form-control"
//               name="email"
//               placeholder="Email"
//               value={formData.email || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="text"
//               className="form-control"
//               name="mobailenumber"
//               placeholder="Mobile Number"
//               value={formData.mobailenumber || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="text"
//               className="form-control"
//               name="wpnumber"
//               placeholder="Whatsapp Number"
//               value={formData.wpnumber || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-12">
//             <textarea
//               className="form-control"
//               name="address"
//               rows="2"
//               placeholder="Address"
//               value={formData.address || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-12 text-end">
//             <button type="submit" className="btn btn-success me-2">
//               Update
//             </button>
//             <button type="button" className="btn btn-secondary" onClick={handleCancel}>
//               Cancel
//             </button>
//           </div>
//           <button className="btn btn-outline-primary mb-2" onClick={handleBack}>
//   ← Back to Dashboard
// </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditPatientsProfile;

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import PatientsService from "../PatientsService";

// const EditPatientsProfile = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     loadUser();
//   }, []);

//   const loadUser = () => {
//     try {
//       const storedUser =
//         localStorage.getItem("user") ||
//         localStorage.getItem("patient") ||
//         localStorage.getItem("loginUser") ||
//         localStorage.getItem("currentUser");

//       if (!storedUser) {
//         setError("Please login again");
//         return;
//       }

//       const user = JSON.parse(storedUser);

//       if (!user.patient_id && !user.id) {
//         setError("Patient ID missing");
//         return;
//       }

//       setFormData(user);
//     } catch (err) {
//       console.error(err);
//       setError("Invalid user data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const patientId = formData.patient_id || formData.id;

//     const updatedData = {
//       patient_id: patientId, // 🔥 DO NOT REMOVE
//       name: formData.Name || formData.name,
//       gender: formData.gender,
//       dob: formData.Dob || formData.dob,
//       maritalstatus: formData.maritalstatus,
//       addresscd: formData.address || formData.addresscd,
//       email: formData.email,
//       wpnumber: formData.wpnumber,
//       mobailenumber: formData.mobailenumber,
//     };

//     try {
//       console.log("Updating patient:", updatedData);

//       await PatientsService.updatePatient(patientId, updatedData);

//       // 🔥 Merge instead of overwrite
//       localStorage.setItem(
//         "user",
//         JSON.stringify({ ...formData, ...updatedData }),
//       );

//       Swal.fire({
//         icon: "success",
//         title: "Profile Updated",
//         text: "Your profile has been updated successfully",
//       }).then(() => navigate("/user/dashboard"));
//     } catch (error) {
//       console.error(error);
//       Swal.fire({
//         icon: "error",
//         title: "Update Failed",
//         text: "Something went wrong",
//       });
//     }
//   };

//   const handleCancel = () => {
//     Swal.fire({
//       title: "Cancel Editing?",
//       text: "All unsaved changes will be lost.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes",
//     }).then((result) => {
//       if (result.isConfirmed) navigate("/user/dashboard");
//     });
//   };

//   if (loading) return <p className="text-center mt-4">Loading...</p>;

//   if (error) {
//     return (
//       <div className="container mt-4">
//         <div className="alert alert-danger">{error}</div>
//         <button className="btn btn-primary" onClick={() => navigate("/login")}>
//           Go to Login
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <div className="card shadow p-4">
//         <h4 className="mb-4 text-primary">Edit Profile</h4>

//         <form onSubmit={handleSubmit} className="row g-3">
//           <div className="col-md-6">
//             <input
//               className="form-control"
//               name="Name"
//               placeholder="Name"
//               value={formData.Name || formData.name || ""}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="date"
//               className="form-control"
//               name="Dob"
//               value={(formData.Dob || formData.dob || "").substring(0, 10)}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               className="form-control"
//               name="gender"
//               placeholder="Gender"
//               value={formData.gender || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               className="form-control"
//               name="maritalstatus"
//               placeholder="Marital Status"
//               value={formData.maritalstatus || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="email"
//               className="form-control"
//               name="email"
//               placeholder="Email"
//               value={formData.email || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               className="form-control"
//               name="mobailenumber"
//               placeholder="Mobile Number"
//               value={formData.mobailenumber || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               className="form-control"
//               name="wpnumber"
//               placeholder="Whatsapp Number"
//               value={formData.wpnumber || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-12">
//             <textarea
//               className="form-control"
//               name="address"
//               rows="2"
//               placeholder="Address"
//               value={formData.address || formData.addresscd || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-12 text-end">
//             <button type="submit" className="btn btn-success me-2">
//               Update
//             </button>
//             <button
//               type="button"
//               className="btn btn-secondary"
//               onClick={handleCancel}
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditPatientsProfile;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import PatientsService from "../PatientsService";
import { FaUserEdit, FaSave, FaTimes } from "react-icons/fa";

const EditPatientsProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = () => {
    try {
      const storedUser =
        localStorage.getItem("user") ||
        localStorage.getItem("patient") ||
        localStorage.getItem("loginUser") ||
        localStorage.getItem("currentUser");

      if (!storedUser) {
        setError("Please login again");
        return;
      }

      const user = JSON.parse(storedUser);

      if (!user.patient_id && !user.id) {
        setError("Patient ID missing");
        return;
      }

      setFormData(user);
    } catch (err) {
      console.error(err);
      setError("Invalid user data");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const patientId = formData.patient_id || formData.id;

    const updatedData = {
      patient_id: patientId,
      name: formData.Name || formData.name,
      gender: formData.gender,
      dob: formData.Dob || formData.dob,
      maritalstatus: formData.maritalstatus,
      addresscd: formData.address || formData.addresscd,
      email: formData.email,
      wpnumber: formData.wpnumber,
      mobailenumber: formData.mobailenumber,
    };

    try {
      await PatientsService.updatePatient(patientId, updatedData);

      localStorage.setItem(
        "user",
        JSON.stringify({ ...formData, ...updatedData }),
      );

      Swal.fire({
        icon: "success",
        title: "Profile Updated",
        text: "Your profile has been updated successfully",
      }).then(() => navigate("/user/dashboard"));
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Something went wrong",
      });
    }
  };

  const handleCancel = () => {
    Swal.fire({
      title: "Cancel Editing?",
      text: "All unsaved changes will be lost.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
    }).then((result) => {
      if (result.isConfirmed) navigate("/patient/dashboard");
    });
  };

  if (loading) return <p className="text-center mt-5">Loading profile...</p>;

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container-fluid mt-4 px-4">
      <div className="row g-4">
        {/* ===== LEFT PROFILE CARD ===== */}
        <div className="col-lg-4">
          <div className="card shadow-sm rounded-4 text-center p-4">
            <div
              className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: "90px",
                height: "90px",
                background: "linear-gradient(135deg,#0d6efd,#6610f2)",
                color: "#fff",
                fontSize: "2.5rem",
              }}
            >
              {formData.Name?.charAt(0) || formData.name?.charAt(0) || "P"}
            </div>

            <h5 className="fw-bold mb-1">{formData.Name || formData.name}</h5>
            <p className="text-muted small mb-0">
              Patient ID: {formData.patient_id || formData.id}
            </p>
            <hr />
            <p className="small text-muted">
              Manage your personal and contact information securely.
            </p>
          </div>
        </div>

        {/* ===== RIGHT FORM ===== */}
        <div className="col-lg-8">
          <div className="card shadow rounded-4 p-4">
            <h4 className="fw-bold text-primary mb-4 d-flex align-items-center gap-2">
              <FaUserEdit /> Edit Profile
            </h4>

            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input
                  className="form-control"
                  name="Name"
                  value={formData.Name || formData.name || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  className="form-control"
                  name="Dob"
                  value={(formData.Dob || formData.dob || "").substring(0, 10)}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Gender</label>
                <input
                  className="form-control"
                  name="gender"
                  value={formData.gender || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Marital Status</label>
                <input
                  className="form-control"
                  name="maritalstatus"
                  value={formData.maritalstatus || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Mobile Number</label>
                <input
                  className="form-control"
                  name="mobailenumber"
                  value={formData.mobailenumber || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Whatsapp Number</label>
                <input
                  className="form-control"
                  name="wpnumber"
                  value={formData.wpnumber || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Address</label>
                <textarea
                  className="form-control"
                  name="address"
                  rows="2"
                  value={formData.address || formData.addresscd || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                <button type="submit" className="btn btn-success px-4">
                  <FaSave className="me-2" />
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4"
                  onClick={handleCancel}
                >
                  <FaTimes className="me-2" />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPatientsProfile;
