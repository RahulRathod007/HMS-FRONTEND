// import React from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
// import lifelineLogo from "../assets/lifeline.png"; // Adjust path if needed

// export default function Heading() {
//   const navigate = useNavigate();

//   return (
//     <>
//       {/* Navbar */}
//       <div className="Wrapper position-fixed" style={{ width: "97%", zIndex: 1050 }}>
//         <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow sticky-top">
//           <div className="container-fluid">
//              {/* Previous & Next Arrows */}
//              <div className="d-flex align-items-center mx-3">
//               <button
//                 className="btn btn-outline-light me-2"
//                 onClick={() => navigate(-1)}
//                 title="Go Back"
//               >
//                 <FaArrowLeft />
//               </button>
//               <button
//                 className="btn btn-outline-light"
//                 onClick={() => navigate(1)}
//                 title="Go Forward"
//               >
//                 <FaArrowRight />
//               </button>
//             </div>
//             {/* Logo */}
//             <NavLink className="navbar-brand d-flex align-items-center" to="/">
//               <img
//                 src={lifelineLogo}
//                 alt="Lifeline Logo"
//                 width="50"
//                 height="50"
//                 className="d-inline-block align-text-top me-2"
//               />
//               <span className="fw-bold fs-4">Lifeline Hospital</span>
//             </NavLink>

//             {/* Toggler */}
//             <button
//               className="navbar-toggler"
//               type="button"
//               data-bs-toggle="collapse"
//               data-bs-target="#navbarNavDropdown"
//               aria-controls="navbarNavDropdown"
//               aria-expanded="false"
//               aria-label="Toggle navigation"
//             >
//               <span className="navbar-toggler-icon"></span>
//             </button>

//             {/* Navbar Links */}
//             <div className="collapse navbar-collapse" id="navbarNavDropdown">
//               <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
//                 <li className="nav-item">
//                   <NavLink className="nav-link fw-semibold" to="/">
//                     🏠 Home
//                   </NavLink>
//                 </li>

//                 {/* Login Dropdown */}
//                 <li className="nav-item dropdown border-5">
//                   <a
//                     className="nav-link dropdown-toggle btn btn-success fw-semibold text-white"
//                     href="#"
//                     id="loginDropdown"
//                     role="button"
//                     data-bs-toggle="dropdown"
//                     aria-expanded="false"
//                   >
//                     🔐 Login
//                   </a>
//                   <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="loginDropdown">
//                     <li><NavLink className="dropdown-item" to="/patientslogin">👤 Patient</NavLink></li>
//                     <li><NavLink className="dropdown-item" to="/doctorlogin">🩺 Doctor</NavLink></li>
//                     <li><NavLink className="dropdown-item" to="/ReceptionistLogin">💼 Receptionist</NavLink></li>
//                     <li><NavLink className="dropdown-item" to="/admin">🛠️ Admin</NavLink></li>
//                   </ul>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </nav>
//       </div>
//     </>
//   );
// }

import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaMoon,
  FaSun,
  FaSignOutAlt,
  FaUserEdit,
  FaHome,
  FaSignInAlt,
  FaUserInjured,
  FaUserMd,
  FaUserTie,
  FaUserShield,
} from "react-icons/fa";
import lifelineLogo from "../assets/lifeline.png";

export default function Heading() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [theme, setTheme] = useState("light");
  const [loginOpen, setLoginOpen] = useState(false);

  /* ================= LOAD USER + ROLE ================= */
  useEffect(() => {
    const userData =
      localStorage.getItem("user") ||
      localStorage.getItem("patient") ||
      localStorage.getItem("doctor") ||
      localStorage.getItem("admin") ||
      localStorage.getItem("receptionist") ||
      localStorage.getItem("loginUser");

    if (userData) {
      const parsed = JSON.parse(userData);
      setUser(parsed);

      if (localStorage.getItem("patient")) setRole("patient");
      else if (localStorage.getItem("doctor")) setRole("doctor");
      else if (localStorage.getItem("admin")) setRole("admin");
      else if (localStorage.getItem("receptionist")) setRole("receptionist");
      else if (parsed?.role) setRole(parsed.role);
    }
  }, []);

  /* ================= THEME ================= */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-bs-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-bs-theme", next);
  };

  /* ================= PROFILE ROUTE ================= */
  const getProfileRoute = () => {
    switch (role) {
      case "doctor":
        return "/doctor/dashboard";
      case "admin":
        return "/adminpanel";
      case "receptionist":
        return "/receptionist/dashboard";
      default:
        return "/user/dashboard";
    }
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.clear();
    switch (role) {
      case "doctor":
        navigate("/doctorlogin");
        break;
      case "admin":
        navigate("/admin");
        break;
      case "receptionist":
        navigate("/receptionistLogin");
        break;
      default:
        navigate("/patientslogin");
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100"
      style={{ zIndex: 1050 }}
    >
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary bg-opacity-30 shadow-sm px-3">
        <div className="container-fluid">
          {/* ================= BRAND ================= */}
          <NavLink
            to="/"
            className="navbar-brand d-flex align-items-center gap-2"
          >
            <img
              src={lifelineLogo}
              alt="Lifeline Hospital"
              width="44"
              height="44"
              className="rounded-circle bg-white p-1"
            />
            <div className="lh-1 text-white">
              <span className="fw-bold fs-5">Lifeline Hospital</span>
              <small className="d-block opacity-75">
                Healthcare Management
              </small>
            </div>
          </NavLink>

          {/* ✅ TOGGLER (THIS FIXES MOBILE ISSUE) */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* ================= MENU ================= */}
          <div
            className="collapse navbar-collapse justify-content-end"
            id="mainNavbar"
          >
            <ul className="navbar-nav align-items-lg-center gap-3 mt-3 mt-lg-0">
              <li className="nav-item">
                <NavLink to="/" className="nav-link fw-semibold text-white">
                  <FaHome className="me-2" /> Home
                </NavLink>
              </li>

              <li className="nav-item">
                <button
                  className="btn btn-light btn-sm rounded-circle"
                  onClick={toggleTheme}
                >
                  {theme === "light" ? <FaMoon /> : <FaSun />}
                </button>
              </li>

              {!user ? (
                <li className="nav-item position-relative">
                  <button
                    className="btn btn-success rounded-pill px-4 fw-semibold d-flex align-items-center gap-2"
                    onClick={() => setLoginOpen(!loginOpen)}
                  >
                    <FaSignInAlt /> Login
                  </button>

                  {loginOpen && (
                    <div
                      className="position-absolute end-0 mt-3 bg-white shadow-lg rounded-4 p-3"
                      style={{ width: "250px" }}
                    >
                      <LoginItem
                        icon={<FaUserInjured />}
                        color="#198754"
                        label="Patient"
                        onClick={() => navigate("/patientslogin")}
                      />
                      <LoginItem
                        icon={<FaUserMd />}
                        color="#0d6efd"
                        label="Doctor"
                        onClick={() => navigate("/doctorlogin")}
                      />
                      <LoginItem
                        icon={<FaUserTie />}
                        color="#fd7e14"
                        label="Receptionist"
                        onClick={() => navigate("/ReceptionistLogin")}
                      />
                      <LoginItem
                        icon={<FaUserShield />}
                        color="#6f42c1"
                        label="Admin"
                        onClick={() => navigate("/admin")}
                      />
                    </div>
                  )}
                </li>
              ) : (
                <li className="nav-item dropdown">
                  <button
                    className="btn btn-light rounded-pill px-3 d-flex align-items-center gap-2"
                    data-bs-toggle="dropdown"
                  >
                    <FaUserCircle size={22} />
                    <span className="fw-semibold">
                      {user.Name || user.name || user.username || "User"}
                    </span>
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                    <li>
                      <NavLink className="dropdown-item" to={getProfileRoute()}>
                        <FaUserEdit className="me-2" /> Profile
                      </NavLink>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <FaSignOutAlt className="me-2" /> Logout
                      </button>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

/* ================= LOGIN ITEM ================= */
const LoginItem = ({ icon, label, onClick, color }) => (
  <button
    className="w-100 d-flex align-items-center gap-3 px-3 py-2 rounded border-0 mb-2 text-start"
    style={{ background: "#f8f9fa" }}
    onClick={onClick}
  >
    <span
      className="d-flex align-items-center justify-content-center rounded-circle text-white"
      style={{ width: "36px", height: "36px", backgroundColor: color }}
    >
      {icon}
    </span>
    <span className="fw-medium">{label} Login</span>
  </button>
);
