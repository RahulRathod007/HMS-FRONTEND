// import React, { useEffect, useState } from "react";
// import {
//   FaCalendarAlt,
//   FaUserInjured,
//   FaPrescriptionBottleAlt,
//   FaClock,
//   FaUserEdit,
//   FaUserMd,
//   FaSignOutAlt,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";

// import ViewAppointments from "../Components/ViewAppointments";
// import ManagePatients from "../Components/ManagePatients";
// import ViewSchedule from "../Components/ViewSchedule";
// import EditDoctor from "../Components/EditDOctor";
// import MedicalCertificateForm from "../Components/MedicalCertificateForm";

// const DoctorDashboard = () => {
//   const [doctorName, setDoctorName] = useState("Doctor");
//   const [hospitalName, setHospitalName] = useState("Hospital");
//   const [selectedPage, setSelectedPage] = useState("appointments");

//   const navigate = useNavigate();

//   // ✅ LOAD DOCTOR DATA
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (storedUser) {
//       try {
//         const user = JSON.parse(storedUser);

//         setDoctorName(user?.name || user?.Name || user?.username || "Doctor");

//         setHospitalName(
//           user?.hospital_name || user?.hospitalName || "LifeLine Hospital"
//         );
//       } catch (error) {
//         console.error("Invalid user data");
//       }
//     }
//   }, []);

//   // ✅ LOGOUT HANDLER
//   const handleLogout = () => {
//     Swal.fire({
//       title: "Logout?",
//       text: "Do you want to logout?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         localStorage.removeItem("user");
//         navigate("/doctorlogin");
//       }
//     });
//   };

//   return (
//     <>
//       {/* ===== HEADER (SAME AS PREVIOUS STYLE) ===== */}
//       <nav className="navbar navbar-dark bg-primary fixed-top px-4">
//         <span className="navbar-brand fw-bold">🏥 {hospitalName}</span>

//         <div className="d-flex align-items-center text-white">
//           <FaUserMd className="me-2" />
//           <span className="me-4">Dr. {doctorName}</span>

//           <button className="btn btn-danger btn-sm" onClick={handleLogout}>
//             <FaSignOutAlt /> Logout
//           </button>
//         </div>
//       </nav>

//       {/* ===== BODY ===== */}
//       <div className="d-flex min-vh-100" style={{ marginTop: "70px" }}>
//         {/* ===== SIDEBAR ===== */}
//         <div className="bg-primary text-white p-4" style={{ width: "250px" }}>
//           <ul className="nav flex-column gap-3">
//             <li className="nav-item">
//               <button
//                 className="nav-link text-white btn btn-link"
//                 onClick={() => setSelectedPage("appointments")}
//               >
//                 <FaCalendarAlt className="me-2" /> Today's Appointments
//               </button>
//             </li>

//             <li className="nav-item">
//               <button
//                 className="nav-link text-white btn btn-link"
//                 onClick={() => setSelectedPage("patients")}
//               >
//                 <FaUserInjured className="me-2" /> Manage Patients
//               </button>
//             </li>

//             <li className="nav-item">
//               <button
//                 className="nav-link text-white btn btn-link"
//                 onClick={() => setSelectedPage("schedule")}
//               >
//                 <FaClock className="me-2" /> View Schedule
//               </button>
//             </li>

//             <li className="nav-item">
//               <button
//                 className="nav-link text-white btn btn-link"
//                 onClick={() => setSelectedPage("certificate")}
//               >
//                 <FaPrescriptionBottleAlt className="me-2" /> Medical Certificate
//               </button>
//             </li>

//             <li className="nav-item">
//               <button
//                 className="nav-link text-white btn btn-link"
//                 onClick={() => setSelectedPage("profile")}
//               >
//                 <FaUserEdit className="me-2" /> Edit Profile
//               </button>
//             </li>
//           </ul>
//         </div>

//         {/* ===== MAIN CONTENT ===== */}
//         <div className="flex-grow-1 p-4">
//           {selectedPage === "appointments" && <ViewAppointments />}
//           {selectedPage === "patients" && <ManagePatients />}
//           {selectedPage === "schedule" && <ViewSchedule />}
//           {selectedPage === "certificate" && <MedicalCertificateForm />}
//           {selectedPage === "profile" && <EditDoctor />}
//         </div>
//       </div>
//     </>
//   );
// };

// export default DoctorDashboard;

import React, { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaUserInjured,
  FaPrescriptionBottleAlt,
  FaClock,
  FaUserEdit,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Heading from "../Pages/Heading";
import ViewAppointments from "../Components/ViewAppointments";
import ManagePatients from "../Components/ManagePatients";
import ViewSchedule from "../Components/ViewSchedule";
import EditDoctor from "../Components/EditDOctor";
import MedicalCertificateForm from "../Components/MedicalCertificateForm";

const DoctorDashboard = () => {
  const navigate = useNavigate();

  const [doctorName, setDoctorName] = useState("Doctor");
  const [selectedPage, setSelectedPage] = useState("appointments");

  /* =========================================================
     ✅ CRITICAL FIX — runs BEFORE render logic breaks
     ========================================================= */
  useEffect(() => {
    const doctorRaw = localStorage.getItem("doctor");
    const userRaw = localStorage.getItem("user");

    // 1️⃣ Doctor not logged in → redirect
    if (!doctorRaw) {
      navigate("/doctorlogin", { replace: true });
      return;
    }

    // 2️⃣ Sync doctor → user (for Heading.jsx)
    if (!userRaw) {
      localStorage.setItem("user", doctorRaw);
    }

    // 3️⃣ Load doctor name
    try {
      const doctor = JSON.parse(doctorRaw);
      setDoctorName(doctor?.name || doctor?.Name || "Doctor");
    } catch {
      navigate("/doctorlogin", { replace: true });
    }
  }, [navigate]);

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Do you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
    }).then((res) => {
      if (res.isConfirmed) {
        localStorage.removeItem("doctor");
        localStorage.removeItem("user");
        navigate("/doctorlogin", { replace: true });
      }
    });
  };

  return (
    <>
      {/* ✅ SAME HEADER AS PATIENT DASHBOARD */}
      <Heading />

      <div className="d-flex min-vh-100" style={{ marginTop: "80px" }}>
        {/* ================= SIDEBAR ================= */}
        <div
          className="text-white p-4"
          style={{
            width: "260px",
            background: "linear-gradient(180deg, #0d6efd, #6610f2)",
          }}
        >
          <div className="text-center mb-4">
            <div className="fw-semibold">Welcome</div>
            <strong>Dr. {doctorName}</strong>
          </div>

          <ul className="nav flex-column gap-2">
            <SidebarItem
              icon={<FaCalendarAlt />}
              label="Today's Appointments"
              onClick={() => setSelectedPage("appointments")}
            />
            <SidebarItem
              icon={<FaUserInjured />}
              label="Manage Patients"
              onClick={() => setSelectedPage("patients")}
            />
            <SidebarItem
              icon={<FaClock />}
              label="View Schedule"
              onClick={() => setSelectedPage("schedule")}
            />
            <SidebarItem
              icon={<FaPrescriptionBottleAlt />}
              label="Medical Certificate"
              onClick={() => setSelectedPage("certificate")}
            />
            <SidebarItem
              icon={<FaUserEdit />}
              label="Edit Profile"
              onClick={() => setSelectedPage("profile")}
            />
            <SidebarItem icon="🚪" label="Logout" onClick={handleLogout} />
          </ul>
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="flex-grow-1 p-4 bg-light">
          <div
            className="p-4 rounded-4 text-white mb-4 shadow"
            style={{
              background: "linear-gradient(135deg, #198754, #20c997)",
            }}
          >
            <h4>Hello, {doctorName} 👋</h4>
            <p className="mb-0">Your doctor dashboard at a glance</p>
          </div>

          {selectedPage === "appointments" && <ViewAppointments />}
          {selectedPage === "patients" && <ManagePatients />}
          {selectedPage === "schedule" && <ViewSchedule />}
          {selectedPage === "certificate" && <MedicalCertificateForm />}
          {selectedPage === "profile" && <EditDoctor />}
        </div>
      </div>
    </>
  );
};

/* ================= SIDEBAR ITEM ================= */
const SidebarItem = ({ icon, label, onClick }) => (
  <li className="nav-item">
    <button
      onClick={onClick}
      className="btn w-100 text-white text-start d-flex align-items-center gap-3 px-3 py-2 rounded"
      style={{
        background: "rgba(255,255,255,0.12)",
        border: "none",
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
  </li>
);

export default DoctorDashboard;
