// import React, { useState } from "react";
// import Swal from "sweetalert2";
// import DoctorsService from "../DoctorsService";

// const AddDoctor = () => {
//   const [doctorData, setDoctorData] = useState({
//     name: "",
//     specialization: "",
//     contact: "",
//     availability: ""
//   });

//   const handleInputChange = (e) => {
//     setDoctorData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleAddDoctor = (e) => {
//     e.preventDefault();

//     // Debugging to check the state of doctorData
//     console.log("Doctor Data Submitted: ", doctorData);

//     if (!doctorData.name.trim()) {
//       Swal.fire("Validation Error", "Please enter doctor's name.", "warning");
//       return;
//     }

//     if (doctorData.name.charAt(0) !== doctorData.name.charAt(0).toUpperCase()) {
//       Swal.fire("Validation Error",  "Doctors First letter  must be capitalized.", "warning");
//       return;
//     }

//     if (!doctorData.specialization.trim()) {
//       Swal.fire("Validation Error", "Please enter specialization.", "warning");
//       return;
//     }

//     if (!doctorData.contact.trim()) {
//       Swal.fire("Validation Error", "Please enter a valid mobile number.", "warning");
//       return;
//     }

//     if (!/^\d{10}$/.test(doctorData.contact)) {
//       Swal.fire("Validation Error", "Mobile number must be 10 digits.", "warning");
//       return;
//     }

//     if (!doctorData.availability.trim()) {
//       Swal.fire("Validation Error", "Please enter availability.", "warning");
//       return;
//     }

//     // API call to add doctor
//     DoctorsService.CreateDoctor(doctorData)
//       .then((res) => {
//         Swal.fire({
//           title: "Doctor Added!",
//           text: res.data || "New doctor has been successfully added.",
//           icon: "success",
//           showConfirmButton: false,
//           timer: 2000,
//           position: "center"
//         });

//         // Reset the form
//         setDoctorData({
//           name: "",
//           specialization: "",
//           contact: "",
//           availability: ""
//         });
//       })
//       .catch((err) => {
//         console.error("Error while adding doctor:", err);
//         Swal.fire({
//           title: "Failed!",
//           text: "Something went wrong while adding doctor.",
//           icon: "error"
//         });
//       });
//   };

//   return (
//     <div className="container mt-4 d-flex justify-content-center">
//       <div className="card shadow-sm p-4" style={{ maxWidth: "600px", width: "100%" }}>
//         <h4 className="text-center mb-3 fw-semibold text-primary">➕ Add New Doctor</h4>
//         <form onSubmit={handleAddDoctor}>
//           <div className="mb-2">
//             <label className="form-label">Name</label>
//             <input
//               type="text"
//               className="form-control form-control-sm"
//               name="name"
//               value={doctorData.name}
//               onChange={handleInputChange}
//             />
//           </div>
//           <div className="mb-2">
//             <label className="form-label">Specialization</label>
//             <input
//               type="text"
//               className="form-control form-control-sm"
//               name="specialization"
//               value={doctorData.specialization}
//               onChange={handleInputChange}
//             />
//           </div>
//           <div className="mb-2">
//             <label className="form-label">Contact</label>
//             <input
//               type="text"
//               className="form-control form-control-sm"
//               name="contact"
//               value={doctorData.contact}
//               onChange={handleInputChange}
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Availability</label>
//             <input
//               type="text"
//               className="form-control form-control-sm"
//               name="availability"
//               value={doctorData.availability}
//               onChange={handleInputChange}
//             />
//           </div>
//           <button type="submit" className="btn btn-success w-100 py-2">Add Doctor</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddDoctor;

import React, { useState } from "react";
import Swal from "sweetalert2";
import DoctorsService from "../DoctorsService";

const AddDoctor = () => {
  const [doctorData, setDoctorData] = useState({
    name: "",
    specialization: "",
    contact: "",
    email: "",
    availability: "",
  });

  const handleInputChange = (e) => {
    setDoctorData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAddDoctor = (e) => {
    e.preventDefault();

    if (!doctorData.name.trim()) {
      Swal.fire("Validation Error", "Doctor name is required", "warning");
      return;
    }

    if (doctorData.name.charAt(0) !== doctorData.name.charAt(0).toUpperCase()) {
      Swal.fire(
        "Validation Error",
        "Doctor name must start with a capital letter",
        "warning",
      );
      return;
    }

    if (!doctorData.specialization.trim()) {
      Swal.fire("Validation Error", "Specialization is required", "warning");
      return;
    }

    if (!/^\d{10}$/.test(doctorData.contact)) {
      Swal.fire("Validation Error", "Contact must be 10 digits", "warning");
      return;
    }

    if (!doctorData.email.trim() || !doctorData.email.includes("@")) {
      Swal.fire("Validation Error", "Valid email is required", "warning");
      return;
    }

    if (!doctorData.availability.trim()) {
      Swal.fire("Validation Error", "Availability is required", "warning");
      return;
    }

    DoctorsService.CreateDoctor(doctorData)
      .then((res) => {
        Swal.fire({
          icon: "success",
          title: "Doctor Added Successfully",
          timer: 2000,
          showConfirmButton: false,
        });

        setDoctorData({
          name: "",
          specialization: "",
          contact: "",
          email: "",
          availability: "",
        });
      })
      .catch(() => {
        Swal.fire("Error", "Failed to add doctor", "error");
      });
  };

  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        {/* LEFT INFO PANEL */}
        <div className="col-lg-4 d-none d-lg-flex">
          <div
            className="p-4 w-100 rounded-4 text-white shadow"
            style={{
              background: "linear-gradient(135deg,#0d6efd,#6610f2)",
            }}
          >
            <h3 className="fw-bold mb-3">Doctor Registration</h3>
            <p className="opacity-75">
              Add doctors who will be available for appointments, prescriptions,
              and patient care.
            </p>

            <ul className="small mt-4">
              <li>✔ DB verified fields</li>
              <li>✔ Email required</li>
              <li>✔ Used across dashboards</li>
            </ul>
          </div>
        </div>

        {/* FORM */}
        <div className="col-lg-6 col-md-10">
          <div
            className="p-4 p-md-5 rounded-4 shadow-lg"
            style={{
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
            }}
          >
            <h4 className="fw-bold text-primary mb-3">Add New Doctor</h4>

            <form onSubmit={handleAddDoctor}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Doctor Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={doctorData.name}
                    onChange={handleInputChange}
                    placeholder="Dr. Rahul"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Specialization</label>
                  <input
                    type="text"
                    className="form-control"
                    name="specialization"
                    value={doctorData.specialization}
                    onChange={handleInputChange}
                    placeholder="Cardiology"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Contact</label>
                  <input
                    type="text"
                    className="form-control"
                    name="contact"
                    value={doctorData.contact}
                    onChange={handleInputChange}
                    placeholder="9876543210"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={doctorData.email}
                    onChange={handleInputChange}
                    placeholder="doctor@gmail.com"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Availability</label>
                  <input
                    type="text"
                    className="form-control"
                    name="availability"
                    value={doctorData.availability}
                    onChange={handleInputChange}
                    placeholder="Mon-Fri, 9AM - 5PM"
                  />
                </div>
              </div>

              <div className="mt-4 d-grid">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg rounded-pill shadow"
                >
                  Save Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
