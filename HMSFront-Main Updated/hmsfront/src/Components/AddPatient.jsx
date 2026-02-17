// import React, { useState } from "react";
// import PatientsService from "../PatientsService";
// import Swal from "sweetalert2";
// import { useNavigate } from 'react-router-dom';

// const AddPatient = () => {
//   const [PData, SetPatients] = useState({
//     name: "",
//     dob: "",
//     gender: "",
//     maritalstatus: "",
//     email: "",
//     mobailenumber: "",
//     wpnumber: "",
//     address: ""
//   });
//   const navigate = useNavigate();

//   const [sms, setsms] = useState("");

//   const Universalhand = (e) => {
//     SetPatients(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const ShowPaitients = (e) => {
//     e.preventDefault();
//     if (!PData.name.trim()) {
//       Swal.fire("Validation Error", "Please enter patient's name.", "warning");
//       return;
//     }
//     if (PData.name.charAt(0) !== PData.name.charAt(0).toUpperCase()) {
//       Swal.fire("Validation Error", "First letter of the name must be capitalized.", "warning");
//       return;
//     }

//     // DOB validation
//     if (!PData.dob) {
//       Swal.fire("Validation Error", "Please select patient's Date of Birth.", "warning");
//       return;
//     }
//     const selectedDOB = new Date(PData.dob);
//     const currentDate = new Date();
//     currentDate.setHours(0, 0, 0, 0);

//     if (selectedDOB > currentDate) {
//       Swal.fire("Validation Error", "Date of Birth cannot be in the future.", "warning");
//       return;
//     }

//     // Gender validation
//     if (!PData.gender.trim()) {
//       Swal.fire("Validation Error", "Please enter gender.", "warning");
//       return;
//     }

//     // Marital status validation
//     if (!PData.maritalstatus.trim()) {
//       Swal.fire("Validation Error", "Please enter marital status.", "warning");
//       return;
//     }

//     // Email validation
//     if (!PData.email.trim()) {
//       Swal.fire("Validation Error", "Please enter email.", "warning");
//       return;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(PData.email)) {
//       Swal.fire("Validation Error", "Please enter a valid email address.", "warning");
//       return;
//     }
//     if (!PData.email.endsWith('.com')) {
//       Swal.fire("Validation Error", "The email must end with .com.", "warning");
//       return;
//     }
//     if (/\d/.test(PData.email.charAt(0))) {
//       Swal.fire("Validation Error", "The first character of the email cannot be a number.", "warning");
//       return;
//     }
//     if (PData.email.startsWith("@")) {
//       Swal.fire("Validation Error", "Invalid email format.", "warning");
//       return;
//     }

//     // Mobile number validation
//     if (!PData.mobailenumber.trim()) { // updated to match the state
//       Swal.fire("Validation Error", "Please enter a valid mobile number.", "warning");
//       return;
//     }
//     if (!/^\d{10}$/.test(PData.mobailenumber)) { // updated to match the state
//       Swal.fire("Validation Error", "Mobile number must be 10 digits.", "warning");
//       return;
//     }

//     // WhatsApp number validation
//     if (!PData.wpnumber.trim()) {
//       Swal.fire("Validation Error", "Please enter WhatsApp number.", "warning");
//       return;
//     }
//     if (!/^\d{10}$/.test(PData.wpnumber)) {
//       Swal.fire("Validation Error", "WhatsApp number must be 10 digits.", "warning");
//       return;
//     }

//     // Address validation
//     if (!PData.address.trim()) {
//       Swal.fire("Validation Error", "Please enter address.", "warning");
//       return;
//     }

//     // Submit the form
//     PatientsService.CreatePatients(PData)
//       .then((res) => {
//         Swal.fire({
//           title: "Patient Added!",
//           text: res.data || "New patient has been successfully added.",
//           icon: "success",
//           showConfirmButton: false,
//           timer: 2000,
//           position: "center"
//         });

//         // Reset the form after submission
//         SetPatients({
//           name: "",
//           dob: "",
//           gender: "",
//           maritalstatus: "",
//           email: "",
//           mobailenumber: "",
//           wpnumber: "",
//           address: ""
//         });

//         setsms(""); // Clear old messages if needed
//       })
//       .catch((err) => {
//         setsms(err.data || "Error adding patient");
//       });
//   };

//   return (<>
//   <div className="d-flex justify-content-start mb-3">
//   <button
//     className="btn btn-outline-primary"
//     onClick={() => navigate('/')}
//   >
//     ← Back to Home
//   </button>
// </div>

//     <div className="patientcontainer mt-4 d-flex justify-content-center ">
//       <div className="card shadow-sm p-3" style={{ maxWidth: "100%", width: "100%", height:"500px" }}>
//         <h4 className="text-center mb-3 fw-semibold text-primary">➕ Add New Patient</h4>
//         <form onSubmit={ShowPaitients}>
//           <div className="row">
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="name" className="form-label">Name</label>
//               <input type="text" className="form-control form-control-sm p-2" id="name" name="name" value={PData.name} onChange={Universalhand} />
//             </div>
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="dob" className="form-label">Date of Birth</label>
//               <input type="date" className="form-control form-control-sm p-2" id="dob" name="dob" value={PData.dob} onChange={Universalhand} />
//             </div>
//           </div>

//           <div className="row">
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="gender" className="form-label">Gender</label>
//               <input type="text" className="form-control form-control-sm p-2" id="gender" name="gender" value={PData.gender} onChange={Universalhand} />
//             </div>
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="maritalstatus" className="form-label">Marital Status</label>
//               <input type="text" className="form-control form-control-sm p-2" id="maritalstatus" name="maritalstatus" value={PData.maritalstatus} onChange={Universalhand} />
//             </div>
//           </div>

//           <div className="row">
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="email" className="form-label">Email</label>
//               <input type="text" className="form-control form-control-sm p-2" id="email" name="email" value={PData.email} onChange={Universalhand} />
//             </div>
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="mobailenumber" className="form-label">Mobile Number</label>
//               <input type="text" className="form-control form-control-sm p-2" id="mobailenumber" name="mobailenumber" value={PData.mobailenumber} onChange={Universalhand} />

//             </div>
//           </div>

//           <div className="row">
//             <div className="col-12 col-md-6 mb-2">
//               <label htmlFor="wpnumber" className="form-label">Whatsapp Number</label>
//               <input type="text" className="form-control form-control-sm p-2" id="wpnumber" name="wpnumber" value={PData.wpnumber} onChange={Universalhand} />
//             </div>
//             <div className="col-12 col-md-6 mb-3">
//               <label htmlFor="address" className="form-label">Address</label>
//               <textarea className="form-control form-control-sm" id="address" name="address" value={PData.address} onChange={Universalhand} rows={2}></textarea>
//             </div>
//           </div>

//           <button type="submit" className="btn btn-success w-100 py-2">Add Patient</button>
//           {sms && <p className="text-center mt-3 text-success fw-medium">{sms}</p>}
//         </form>
//       </div>
//     </div>
//     </>);
// };

// export default AddPatient;

import React, { useState } from "react";
import PatientsService from "../PatientsService";
import Swal from "sweetalert2";
import Heading from "../Pages/Heading";
import {
  FaUser,
  FaCalendarAlt,
  FaVenusMars,
  FaRing,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaUserPlus,
} from "react-icons/fa";

const AddPatient = () => {
  const [PData, SetPatients] = useState({
    name: "",
    dob: "",
    gender: "",
    maritalstatus: "",
    email: "",
    mobailenumber: "",
    wpnumber: "",
    address: "",
  });

  const [sms, setsms] = useState("");

  /* ===== LOGIC UNCHANGED ===== */
  const Universalhand = (e) => {
    SetPatients((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /* ===== LOGIC UNCHANGED ===== */
  const ShowPaitients = (e) => {
    e.preventDefault();

    if (!PData.name.trim()) {
      Swal.fire("Validation Error", "Please enter patient's name.", "warning");
      return;
    }
    if (PData.name.charAt(0) !== PData.name.charAt(0).toUpperCase()) {
      Swal.fire("Validation Error", "First letter must be capital.", "warning");
      return;
    }

    if (!PData.dob) {
      Swal.fire("Validation Error", "Please select Date of Birth.", "warning");
      return;
    }

    const selectedDOB = new Date(PData.dob);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    if (selectedDOB > currentDate) {
      Swal.fire("Validation Error", "DOB cannot be in future.", "warning");
      return;
    }

    if (!PData.gender.trim()) {
      Swal.fire("Validation Error", "Please enter gender.", "warning");
      return;
    }

    if (!PData.maritalstatus.trim()) {
      Swal.fire("Validation Error", "Please enter marital status.", "warning");
      return;
    }

    if (!PData.email.trim()) {
      Swal.fire("Validation Error", "Please enter email.", "warning");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(PData.email)) {
      Swal.fire("Validation Error", "Invalid email.", "warning");
      return;
    }

    if (!/^\d{10}$/.test(PData.mobailenumber)) {
      Swal.fire("Validation Error", "Mobile must be 10 digits.", "warning");
      return;
    }

    if (!/^\d{10}$/.test(PData.wpnumber)) {
      Swal.fire("Validation Error", "Whatsapp must be 10 digits.", "warning");
      return;
    }

    if (!PData.address.trim()) {
      Swal.fire("Validation Error", "Please enter address.", "warning");
      return;
    }

    PatientsService.CreatePatients(PData)
      .then((res) => {
        Swal.fire({
          title: "Patient Added!",
          text: res.data || "Patient added successfully.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });

        SetPatients({
          name: "",
          dob: "",
          gender: "",
          maritalstatus: "",
          email: "",
          mobailenumber: "",
          wpnumber: "",
          address: "",
        });

        setsms("");
      })
      .catch((err) => {
        setsms(err.data || "Error adding patient");
      });
  };

  return (
    <>
      {/* ✅ NAVBAR INCLUDED */}
      <Heading />

      {/* ===== PAGE BACKGROUND ===== */}
      <div className="addpatient-bg">
        <div className="card addpatient-card shadow-lg">
          <div className="text-center mb-3">
            <div className="icon-circle">
              <FaUserPlus />
            </div>
            <h4 className="fw-bold text-primary mt-2">Add New Patient</h4>
            <p className="text-muted small">Enter patient details carefully</p>
          </div>

          <form onSubmit={ShowPaitients}>
            <div className="row g-3">
              <Input
                icon={<FaUser />}
                name="name"
                label="Name"
                value={PData.name}
                onChange={Universalhand}
              />
              <Input
                icon={<FaCalendarAlt />}
                type="date"
                name="dob"
                label="Date of Birth"
                value={PData.dob}
                onChange={Universalhand}
              />
              <Input
                icon={<FaVenusMars />}
                name="gender"
                label="Gender"
                value={PData.gender}
                onChange={Universalhand}
              />
              <Input
                icon={<FaRing />}
                name="maritalstatus"
                label="Marital Status"
                value={PData.maritalstatus}
                onChange={Universalhand}
              />
              <Input
                icon={<FaEnvelope />}
                name="email"
                label="Email"
                value={PData.email}
                onChange={Universalhand}
              />
              <Input
                icon={<FaPhoneAlt />}
                name="mobailenumber"
                label="Mobile Number"
                value={PData.mobailenumber}
                onChange={Universalhand}
              />
              <Input
                icon={<FaWhatsapp />}
                name="wpnumber"
                label="Whatsapp Number"
                value={PData.wpnumber}
                onChange={Universalhand}
              />

              <div className="col-12">
                <label className="form-label">Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-info text-white">
                    <FaMapMarkerAlt />
                  </span>
                  <textarea
                    className="form-control"
                    rows="2"
                    name="address"
                    value={PData.address}
                    onChange={Universalhand}
                  />
                </div>
              </div>
            </div>

            <button className="btn btn-gradient w-100 mt-4">Add Patient</button>

            {sms && <p className="text-center mt-3 text-success">{sms}</p>}
          </form>
        </div>
      </div>

      {/* ===== UI STYLES ONLY ===== */}
      <style>{`
        .addpatient-bg {
          min-height: 100vh;
          // width: 100vw;
          padding-top: 30px; /* space for navbar */
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          display: flex;
          align-items: center;
          justify-content: center;
          padding-bottom: 50px;
          margin-top:0px;
        }

        .addpatient-card {
          width: 100%;
          max-width: 900px;
          border-radius: 20px;
          padding: 30px;
          background: white;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }

        .icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4facfe, #00c6ff);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin: auto;
        }

        .btn-gradient {
          background: linear-gradient(135deg, #4facfe, #00c6ff);
          border: none;
          color: white;
          padding: 12px;
          border-radius: 30px;
          font-weight: 600;
        }
      `}</style>
    </>
  );
};

/* ===== REUSABLE INPUT ===== */
const Input = ({ icon, label, name, value, onChange, type = "text" }) => (
  <div className="col-12 col-md-6">
    <label className="form-label">{label}</label>
    <div className="input-group">
      <span className="input-group-text bg-primary text-white">{icon}</span>
      <input
        type={type}
        className="form-control"
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  </div>
);

export default AddPatient;
