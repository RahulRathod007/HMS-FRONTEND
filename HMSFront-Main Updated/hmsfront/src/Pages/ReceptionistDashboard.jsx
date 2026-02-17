// import React, { useEffect, useState } from "react";
// import { NavLink } from "react-router-dom";
// import Logout from "./Logout";
// import AppointmentService from "../AppointmentService";

// import {
//   FaUserPlus,
//   FaUsers,
//   FaCalendarPlus,
//   FaCalendarAlt,
//   FaFileInvoiceDollar,
//   FaUserTie,
// } from "react-icons/fa";

// import AddPatient from "../Components/AddPatient";
// import ViewPatients from "../Components/ViewPatients";
// import ViewScheduleReceptionist from "../Components/ViewScheduleRecipnest";
// import ViewAppointmentsReceptionist from "../Components/ViewAppointmentsReceptionist";
// import ViewTests from "../Components/ViewTests";
// import AddTest from "../Components/AddTest";
// import Billing from "../Components/Billing";
// import ViewAllPrescription from "../Components/ViewAllPrescription";
// import ViewCertificates from "../Components/ViewCertificates ";
// import Heading from "./Heading";

// const ReceptionistDashboard = () => {
//   const receptionist = JSON.parse(localStorage.getItem("user"));
//   const receptionistName = receptionist?.name || "Receptionist";

//   const [activeComponent, setActiveComponent] = useState("home");

//   const [stats, setStats] = useState({
//     total: 0,
//     pending: 0,
//     confirmed: 0,
//   });

//   useEffect(() => {
//     AppointmentService.getAppointment().then((res) => {
//       const total = res.data.length;
//       const pending = res.data.filter(
//         (a) => a.status === "Pending" || !a.status,
//       ).length;
//       const confirmed = res.data.filter((a) => a.status === "Confirmed").length;

//       setStats({ total, pending, confirmed });
//     });
//   }, [activeComponent]);

//   return (
//     <>
//       <Heading />

//       <div className="d-flex min-vh-100" style={{ marginTop: "80px" }}>
//         {/* Sidebar */}
//         <div className="bg-primary text-white p-4" style={{ width: "250px" }}>
//           <div className="text-center mb-4">
//             <FaUserTie size={60} />
//             <h5 className="mt-2">Welcome, {receptionistName}</h5>
//           </div>

//           <ul className="nav flex-column gap-3">
//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("addPatient")}
//               >
//                 <FaUserPlus /> Add Patient
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("viewPatients")}
//               >
//                 <FaUsers /> View Patients
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("scheduleAppointment")}
//               >
//                 <FaCalendarPlus /> Schedule Appointment
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("viewAppointments")}
//               >
//                 <FaCalendarAlt /> Manage Appointments
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("prescription")}
//               >
//                 <FaFileInvoiceDollar /> Prescriptions
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("certificate")}
//               >
//                 <FaFileInvoiceDollar /> Certificates
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 className="nav-link text-white"
//                 onClick={() => setActiveComponent("billing")}
//               >
//                 <FaFileInvoiceDollar /> Billing
//               </NavLink>
//             </li>

//             <li className="nav-item dropdown">
//               <span
//                 className="nav-link dropdown-toggle text-white"
//                 data-bs-toggle="dropdown"
//               >
//                 Test
//               </span>
//               <ul className="dropdown-menu">
//                 <li>
//                   <NavLink
//                     className="dropdown-item"
//                     onClick={() => setActiveComponent("viewTest")}
//                   >
//                     View Tests
//                   </NavLink>
//                 </li>
//                 <li>
//                   <NavLink
//                     className="dropdown-item"
//                     onClick={() => setActiveComponent("addTest")}
//                   >
//                     Add Test
//                   </NavLink>
//                 </li>
//               </ul>
//             </li>
//           </ul>
//         </div>

//         {/* Main Content */}
//         <div className="flex-grow-1 p-4">
//           <h2 className="text-primary mb-4">📋 Receptionist Dashboard</h2>

//           {activeComponent === "home" && (
//             <div className="row g-4">
//               <div className="col-md-4">
//                 <div className="card shadow p-3 text-center">
//                   <h5>Total Appointments</h5>
//                   <h2 className="text-primary">{stats.total}</h2>
//                 </div>
//               </div>
//               <div className="col-md-4">
//                 <div className="card shadow p-3 text-center">
//                   <h5>Pending</h5>
//                   <h2 className="text-warning">{stats.pending}</h2>
//                 </div>
//               </div>
//               <div className="col-md-4">
//                 <div className="card shadow p-3 text-center">
//                   <h5>Confirmed</h5>
//                   <h2 className="text-success">{stats.confirmed}</h2>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeComponent === "addPatient" && <AddPatient />}
//           {activeComponent === "viewPatients" && <ViewPatients />}
//           {activeComponent === "scheduleAppointment" && (
//             <ViewScheduleReceptionist />
//           )}
//           {activeComponent === "viewAppointments" && (
//             <ViewAppointmentsReceptionist />
//           )}
//           {activeComponent === "viewTest" && <ViewTests />}
//           {activeComponent === "addTest" && <AddTest />}
//           {activeComponent === "billing" && <Billing />}
//           {activeComponent === "prescription" && <ViewAllPrescription />}
//           {activeComponent === "certificate" && <ViewCertificates />}
//         </div>
//       </div>
//     </>
//   );
// };

// export default ReceptionistDashboard;

import React, { useEffect, useState } from "react";
import AppointmentService from "../AppointmentService";
import {
  FaUserPlus,
  FaUsers,
  FaCalendarPlus,
  FaCalendarAlt,
  FaFileInvoiceDollar,
  FaUserTie,
  FaVials,
  FaBars,
} from "react-icons/fa";

import AddPatient from "../Components/AddPatient";
import ViewPatients from "../Components/ViewPatients";
import ViewScheduleReceptionist from "../Components/ViewScheduleRecipnest";
import ViewAppointmentsReceptionist from "../Components/ViewAppointmentsReceptionist";
import ViewTests from "../Components/ViewTests";
import AddTest from "../Components/AddTest";
import Billing from "../Components/Billing";
import ViewAllPrescription from "../Components/ViewAllPrescription";
import ViewCertificates from "../Components/ViewCertificates ";
import Heading from "./Heading";

const ReceptionistDashboard = () => {
  const receptionist = JSON.parse(localStorage.getItem("user"));
  const receptionistName = receptionist?.name || "Receptionist";

  const [activeComponent, setActiveComponent] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
  });

  useEffect(() => {
    AppointmentService.getAppointment().then((res) => {
      const total = res.data.length;
      const pending = res.data.filter(
        (a) => a.status === "Pending" || !a.status,
      ).length;
      const confirmed = res.data.filter((a) => a.status === "Confirmed").length;

      setStats({ total, pending, confirmed });
    });
  }, [activeComponent]);

  return (
    <>
      <Heading />

      <div
        className="d-flex min-vh-100"
        style={{
          marginTop: "80px",
          background: "radial-gradient(circle at top, #eef2ff, #f8fafc)",
        }}
      >
        {/* ================= SIDEBAR ================= */}
        <aside
          style={{
            width: sidebarOpen ? 260 : 80,
            transition: "all .35s ease",
            background: "linear-gradient(180deg,#1e3a8a,#1e40af,#2563eb)",
            color: "#fff",
            boxShadow: "8px 0 25px rgba(0,0,0,.15)",
          }}
          className="p-3 d-none d-lg-flex flex-column"
        >
          {/* TOGGLE */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="btn btn-sm btn-light mb-4 align-self-end"
          >
            <FaBars />
          </button>

          {/* PROFILE */}
          <div className="text-center mb-4">
            <FaUserTie size={sidebarOpen ? 56 : 32} />
            {sidebarOpen && (
              <h6 className="mt-3 fw-semibold">
                Welcome
                <br />
                {receptionistName}
              </h6>
            )}
          </div>

          {/* MENU */}
          <ul className="nav flex-column gap-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveComponent(item.id)}
                  className="btn w-100 d-flex align-items-center gap-3 px-3 py-2"
                  style={{
                    background:
                      activeComponent === item.id
                        ? "rgba(255,255,255,.95)"
                        : "transparent",
                    color: activeComponent === item.id ? "#1e40af" : "#fff",
                    borderRadius: "14px",
                    fontWeight: activeComponent === item.id ? 600 : 400,
                    boxShadow:
                      activeComponent === item.id
                        ? "0 10px 25px rgba(0,0,0,.2)"
                        : "none",
                    transition: "all .25s ease",
                  }}
                >
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  {sidebarOpen && item.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* ================= MAIN ================= */}
        <main className="flex-grow-1 p-4">
          {/* HEADER */}
          <div className="mb-4">
            <h3 className="fw-bold text-primary">📋 Receptionist Dashboard</h3>
            <p className="text-muted small">
              Smart hospital front-desk management
            </p>
          </div>

          {/* STATS */}
          {activeComponent === "home" && (
            <div className="row g-4">
              <StatCard
                title="Total Appointments"
                value={stats.total}
                gradient="linear-gradient(135deg,#3b82f6,#1d4ed8)"
              />
              <StatCard
                title="Pending"
                value={stats.pending}
                gradient="linear-gradient(135deg,#f59e0b,#b45309)"
              />
              <StatCard
                title="Confirmed"
                value={stats.confirmed}
                gradient="linear-gradient(135deg,#22c55e,#15803d)"
              />
            </div>
          )}

          {/* MODULES */}
          {activeComponent === "addPatient" && <AddPatient />}
          {activeComponent === "viewPatients" && <ViewPatients />}
          {activeComponent === "scheduleAppointment" && (
            <ViewScheduleReceptionist />
          )}
          {activeComponent === "viewAppointments" && (
            <ViewAppointmentsReceptionist />
          )}
          {activeComponent === "viewTest" && <ViewTests />}
          {activeComponent === "addTest" && <AddTest />}
          {activeComponent === "billing" && <Billing />}
          {activeComponent === "prescription" && <ViewAllPrescription />}
          {activeComponent === "certificate" && <ViewCertificates />}
        </main>
      </div>
    </>
  );
};

export default ReceptionistDashboard;

/* ================= MENU ================= */
const menuItems = [
  { id: "addPatient", icon: <FaUserPlus />, label: "Add Patient" },
  { id: "viewPatients", icon: <FaUsers />, label: "View Patients" },
  { id: "scheduleAppointment", icon: <FaCalendarPlus />, label: "Schedule" },
  { id: "viewAppointments", icon: <FaCalendarAlt />, label: "Appointments" },
  { id: "prescription", icon: <FaFileInvoiceDollar />, label: "Prescriptions" },
  { id: "certificate", icon: <FaFileInvoiceDollar />, label: "Certificates" },
  { id: "billing", icon: <FaFileInvoiceDollar />, label: "Billing" },
  { id: "viewTest", icon: <FaVials />, label: "View Tests" },
  { id: "addTest", icon: <FaVials />, label: "Add Test" },
];

/* ================= STAT CARD ================= */
const StatCard = ({ title, value, gradient }) => (
  <div className="col-md-4">
    <div
      className="p-4 text-white h-100"
      style={{
        borderRadius: "22px",
        background: gradient,
        boxShadow: "0 25px 40px rgba(0,0,0,.25)",
        transform: "translateY(0)",
        transition: "all .3s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-6px)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <h6 className="opacity-75">{title}</h6>
      <h1 className="fw-bold">{value}</h1>
    </div>
  </div>
);
