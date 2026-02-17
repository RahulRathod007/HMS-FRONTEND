// import React, { useState, useEffect } from "react";

// import ViewPharmacy from "../Components/ViewPharmacy";
// import AddPharmacy from "../Components/AddPharmacy";
// import ViewTests from "../Components/ViewTests";
// import AddPatient from "../Components/AddPatient";
// import ViewPatients from "../Components/ViewPatients";
// import PatientsService from "../PatientsService";
// import AddDoctor from "../Components/AddDoctor";
// import ViewDoctors from "../Components/ViewDoctors";
// import DoctorsService from "../DoctorsService";
// import AddReceptionis from "../AddReceptionis";
// import ReceptionisService from "../ReceptionisService";
// import ViewReceptionists from "../ViewReceptionists";
// import Logout from "./Logout";
// import TotalAmount from "../Components/TotalAmount";

// const AdminPanel = () => {
//   const [activeModule, setActiveModule] = useState("home");
//   const [subModule, setSubModule] = useState("");

//   const [counts, setCounts] = useState({
//     patients: 0,
//     doctors: 0,
//     receptionists: 0,
//   });

//   useEffect(() => {
//     const fetchCounts = async () => {
//       try {
//         const patientRes = await PatientsService.getPatients();
//         const doctorRes = await DoctorsService.getDoctors();
//         const receptionistRes = await ReceptionisService.getReceptionis();

//         setCounts({
//           patients: patientRes.data.length,
//           doctors: doctorRes.data.length,
//           receptionists: receptionistRes.data.length,
//         });
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     fetchCounts();
//   }, []);

//   useEffect(() => {
//     setSubModule("");
//   }, [activeModule]);

//   const renderSidebar = () => (
//     <div
//       className="bg-primary text-white p-3"
//       style={{ width: "250px", height: "100vh" }}
//     >
//       <h3 className="text-center mb-4">Admin Dashboard</h3>

//       <ul className="list-unstyled">
//         <li className="p-2" onClick={() => setActiveModule("patients")}>
//           Patients
//           {activeModule === "patients" && (
//             <ul className="ps-3">
//               <li onClick={() => setSubModule("addPatient")}>Add Patient</li>
//               <li onClick={() => setSubModule("viewPatients")}>
//                 View Patients
//               </li>
//             </ul>
//           )}
//         </li>

//         <li className="p-2" onClick={() => setActiveModule("doctors")}>
//           Doctors
//           {activeModule === "doctors" && (
//             <ul className="ps-3">
//               <li onClick={() => setSubModule("addDoctor")}>Add Doctor</li>
//               <li onClick={() => setSubModule("viewDoctors")}>View Doctors</li>
//             </ul>
//           )}
//         </li>

//         <li className="p-2" onClick={() => setActiveModule("receptionists")}>
//           Receptionists
//           {activeModule === "receptionists" && (
//             <ul className="ps-3">
//               <li onClick={() => setSubModule("addReceptionist")}>
//                 Add Receptionist
//               </li>
//               <li onClick={() => setSubModule("viewReceptionists")}>
//                 View Receptionists
//               </li>
//             </ul>
//           )}
//         </li>

//         <li className="p-2" onClick={() => setActiveModule("pharmacy")}>
//           Pharmacy
//           {activeModule === "pharmacy" && (
//             <ul className="ps-3">
//               <li onClick={() => setSubModule("addPharmacy")}>Add Pharmacy</li>
//               <li onClick={() => setSubModule("viewPharmacy")}>
//                 View Pharmacy
//               </li>
//             </ul>
//           )}
//         </li>

//         <li className="p-2" onClick={() => setActiveModule("tests")}>
//           Lab Tests
//           {activeModule === "tests" && (
//             <ul className="ps-3">
//               <li onClick={() => setSubModule("viewTests")}>View Tests</li>
//             </ul>
//           )}
//         </li>

//         <li className="p-2" onClick={() => setActiveModule("bank")}>
//           Check Bank Balance
//           {activeModule === "bank" && (
//             <ul className="ps-3">
//               <li onClick={() => setSubModule("TotalAmount")}>Total Amount</li>
//             </ul>
//           )}
//         </li>
//       </ul>
//     </div>
//   );

//   const renderContent = () => {
//     switch (subModule) {
//       case "addPatient":
//         return <AddPatient />;
//       case "viewPatients":
//         return <ViewPatients />;
//       case "addDoctor":
//         return <AddDoctor />;
//       case "viewDoctors":
//         return <ViewDoctors />;
//       case "addReceptionist":
//         return <AddReceptionis />;
//       case "viewReceptionists":
//         return <ViewReceptionists />;
//       case "addPharmacy":
//         return <AddPharmacy />;
//       case "viewPharmacy":
//         return <ViewPharmacy />;
//       case "viewTests":
//         return <ViewTests />;
//       case "TotalAmount":
//         return <TotalAmount />;
//       default:
//         return (
//           <div className="container mt-5 text-center">
//             <h2>Welcome to Admin Dashboard</h2>
//           </div>
//         );
//     }
//   };

//   return (
//     <>
//       <Logout />
//       <div className="d-flex" style={{ marginTop: "90px" }}>
//         {renderSidebar()}
//         <div className="flex-grow-1 p-4">{renderContent()}</div>
//       </div>
//     </>
//   );
// };

// export default AdminPanel;

import React, { useState, useEffect } from "react";
import {
  FaUserInjured,
  FaUserMd,
  FaUserTie,
  FaClinicMedical,
  FaFlask,
  FaUniversity,
  FaPlusCircle,
  FaEye,
  FaTachometerAlt,
} from "react-icons/fa";

import ViewPharmacy from "../Components/ViewPharmacy";
import AddPharmacy from "../Components/AddPharmacy";
import ViewTests from "../Components/ViewTests";
import AddPatient from "../Components/AddPatient";
import ViewPatients from "../Components/ViewPatients";
import PatientsService from "../PatientsService";
import AddDoctor from "../Components/AddDoctor";
import ViewDoctors from "../Components/ViewDoctors";
import DoctorsService from "../DoctorsService";
import AddReceptionis from "../AddReceptionis";
import ReceptionisService from "../ReceptionisService";
import ViewReceptionists from "../ViewReceptionists";
import Heading from "../Pages/Heading";
import TotalAmount from "../Components/TotalAmount";

const AdminPanel = () => {
  const [activeModule, setActiveModule] = useState("home");
  const [subModule, setSubModule] = useState("");

  const [counts, setCounts] = useState({
    patients: 0,
    doctors: 0,
    receptionists: 0,
  });

  /* ===== LOGIC UNCHANGED ===== */
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const patientRes = await PatientsService.getPatients();
        const doctorRes = await DoctorsService.getDoctors();
        const receptionistRes = await ReceptionisService.getReceptionis();

        setCounts({
          patients: patientRes.data.length,
          doctors: doctorRes.data.length,
          receptionists: receptionistRes.data.length,
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchCounts();
  }, []);

  useEffect(() => {
    setSubModule("");
  }, [activeModule]);

  /* ===== SIDEBAR ITEM ===== */
  const MenuItem = ({ icon, label, module, children }) => (
    <div
      className={`menu-item ${activeModule === module ? "active" : ""}`}
      onClick={() => setActiveModule(module)}
    >
      <div className="menu-title">
        {icon}
        <span>{label}</span>
      </div>

      {activeModule === module && <div className="submenu">{children}</div>}
    </div>
  );

  const SubItem = ({ icon, label, onClick }) => (
    <div className="submenu-item" onClick={onClick}>
      {icon}
      <span>{label}</span>
    </div>
  );

  const renderContent = () => {
    switch (subModule) {
      case "addPatient":
        return <AddPatient />;
      case "viewPatients":
        return <ViewPatients />;
      case "addDoctor":
        return <AddDoctor />;
      case "viewDoctors":
        return <ViewDoctors />;
      case "addReceptionist":
        return <AddReceptionis />;
      case "viewReceptionists":
        return <ViewReceptionists />;
      case "addPharmacy":
        return <AddPharmacy />;
      case "viewPharmacy":
        return <ViewPharmacy />;
      case "viewTests":
        return <ViewTests />;
      case "TotalAmount":
        return <TotalAmount />;
      default:
        return (
          <div className="dashboard-home">
            <div className="stats-card bg-primary">
              <FaUserInjured />
              <h5>{counts.patients}</h5>
              <p>Patients</p>
            </div>
            <div className="stats-card bg-success">
              <FaUserMd />
              <h5>{counts.doctors}</h5>
              <p>Doctors</p>
            </div>
            <div className="stats-card bg-warning">
              <FaUserTie />
              <h5>{counts.receptionists}</h5>
              <p>Receptionists</p>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Heading />

      <div className="admin-layout">
        {/* ===== SIDEBAR ===== */}
        <aside className="admin-sidebar">
          <h4 className="sidebar-title">
            <FaTachometerAlt /> Admin Panel
          </h4>

          <MenuItem icon={<FaUserInjured />} label="Patients" module="patients">
            <SubItem
              icon={<FaPlusCircle />}
              label="Add Patient"
              onClick={() => setSubModule("addPatient")}
            />
            <SubItem
              icon={<FaEye />}
              label="View Patients"
              onClick={() => setSubModule("viewPatients")}
            />
          </MenuItem>

          <MenuItem icon={<FaUserMd />} label="Doctors" module="doctors">
            <SubItem
              icon={<FaPlusCircle />}
              label="Add Doctor"
              onClick={() => setSubModule("addDoctor")}
            />
            <SubItem
              icon={<FaEye />}
              label="View Doctors"
              onClick={() => setSubModule("viewDoctors")}
            />
          </MenuItem>

          <MenuItem
            icon={<FaUserTie />}
            label="Receptionists"
            module="receptionists"
          >
            <SubItem
              icon={<FaPlusCircle />}
              label="Add Receptionist"
              onClick={() => setSubModule("addReceptionist")}
            />
            <SubItem
              icon={<FaEye />}
              label="View Receptionists"
              onClick={() => setSubModule("viewReceptionists")}
            />
          </MenuItem>

          <MenuItem
            icon={<FaClinicMedical />}
            label="Pharmacy"
            module="pharmacy"
          >
            <SubItem
              icon={<FaPlusCircle />}
              label="Add Pharmacy"
              onClick={() => setSubModule("addPharmacy")}
            />
            <SubItem
              icon={<FaEye />}
              label="View Pharmacy"
              onClick={() => setSubModule("viewPharmacy")}
            />
          </MenuItem>

          <MenuItem icon={<FaFlask />} label="Lab Tests" module="tests">
            <SubItem
              icon={<FaEye />}
              label="View Tests"
              onClick={() => setSubModule("viewTests")}
            />
          </MenuItem>

          <MenuItem icon={<FaUniversity />} label="Bank" module="bank">
            <SubItem
              icon={<FaEye />}
              label="Total Amount"
              onClick={() => setSubModule("TotalAmount")}
            />
          </MenuItem>
        </aside>

        {/* ===== CONTENT ===== */}
        <main className="admin-content">{renderContent()}</main>
      </div>

      {/* ===== UI STYLES ===== */}
      <style>{`
        .admin-layout {
          display: flex;
          margin-top: 90px;
          min-height: calc(100vh - 90px);
        }

        .admin-sidebar {
          width: 260px;
          background: #212529;
          color: white;
          padding: 20px;
        }

        .sidebar-title {
          text-align: center;
          margin-bottom: 25px;
          font-weight: 600;
        }

        .menu-item {
          margin-bottom: 10px;
          cursor: pointer;
        }

        .menu-title {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          border-radius: 8px;
          transition: background 0.2s;
        }

        .menu-item.active .menu-title,
        .menu-title:hover {
          background: #343a406e;
        }

        .submenu {
          margin-left: 25px;
          margin-top: 5px;
        }

        .submenu-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 0;
          font-size: 14px;
          cursor: pointer;
          color: #ced4da;
        }

        .submenu-item:hover {
          color: #fff;
        }

        .admin-content {
          flex-grow: 1;
          {/* padding: 30px; */}
          background: #64a1de49;
        }

        .dashboard-home {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        .stats-card {
          padding: 20px;
          border-radius: 15px;
          color: white;
          text-align: center;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .stats-card svg {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .stats-card h5 {
          font-size: 24px;
          margin: 0;
        }

        .stats-card p {
          margin: 0;
          opacity: 0.9;
        }
      `}</style>
    </>
  );
};

export default AdminPanel;
