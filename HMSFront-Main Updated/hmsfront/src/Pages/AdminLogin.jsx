// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Heading from "../Pages/Heading";

// const AdminLogin = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     if (!username || !password) {
//       Swal.fire({
//         icon: "warning",
//         title: "Missing Fields",
//         text: "Please fill all fields.",
//       });
//       return;
//     }

//     if (username === "admin" && password === "admin123") {
//       Swal.fire({
//         icon: "success",
//         title: "Login Successful",
//         text: `Welcome ${username}`,
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       setTimeout(() => {
//         localStorage.setItem("user", JSON.stringify({ username, role: "admin" }));
//         navigate("/adminpanel"); // Redirect to AdminPanel
//       }, 1500);
//     } else {
//       Swal.fire({
//         icon: "error",
//         title: "Login Failed",
//         text: "Invalid username or password.",
//       });
//     }
//   };

//   return (
//     <>
//       <div>
//         <Heading />
//       </div>
//       <div className="login-container" style={{ marginTop: "80px" }}>
//         <div className="login-card shadow">
//           <h2 className="text-center mb-4 text-primary">Admin Login</h2>
//           <input
//             type="text"
//             placeholder="👤 Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className="form-control mb-3"
//           />
//           <input
//             type="password"
//             placeholder="🔒 Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="form-control mb-3"
//           />
//           <button onClick={handleLogin} className="btn btn-primary w-100">
//             🔐 Login
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AdminLogin;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Heading from "../Pages/Heading";
import { FaUserShield, FaUser, FaLock, FaSignInAlt } from "react-icons/fa";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔒 LOGIC UNCHANGED
  const handleLogin = () => {
    if (!username || !password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all fields.",
      });
      return;
    }

    if (username === "admin" && password === "admin123") {
      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome ${username}`,
        timer: 1500,
        showConfirmButton: false,
      });

      setTimeout(() => {
        localStorage.setItem(
          "user",
          JSON.stringify({ username, role: "admin" }),
        );
        navigate("/adminpanel");
      }, 1500);
    } else {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid username or password.",
      });
    }
  };

  return (
    <>
      <Heading />

      {/* ===== BACKGROUND IMAGE ===== */}
      <div className="admin-bg">
        <div className="admin-overlay"></div>

        {/* ===== LOGIN CARD ===== */}
        <div className="admin-card shadow-lg">
          {/* ICON */}
          <div className="admin-icon">
            <FaUserShield />
          </div>

          <h4 className="text-center fw-bold text-dark mb-1">Admin Login</h4>
          <p className="text-center text-muted mb-4">
            Secure system administration access
          </p>

          {/* USERNAME */}
          <div className="input-group mb-3">
            <span className="input-group-text bg-dark text-white">
              <FaUser />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group mb-4">
            <span className="input-group-text bg-secondary text-white">
              <FaLock />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="btn btn-gradient-admin w-100 fw-semibold"
          >
            <FaSignInAlt className="me-2" />
            Login
          </button>
        </div>
      </div>

      {/* ===== UI STYLES (ONLY UI) ===== */}
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow-x: hidden;
        }

        /* BACKGROUND IMAGE */
        .admin-bg {
          width: 100vw;
          min-height: 100vh;
          padding-top: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url("https://images.pexels.com/photos/29948395/pexels-photo-29948395.jpeg");
          background-size: cover;
          background-position: center;
          position: relative;
        }

        /* DARK OVERLAY */
        .admin-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            rgba(0, 0, 0, 0.65),
            rgba(0, 0, 0, 0.85)
          );
          z-index: 1;
        }

        /* GLASS CARD */
        .admin-card {
          width: 380px;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(14px);
          border-radius: 22px;
          padding: 30px;
          position: relative;
          z-index: 2;
          animation: slideUp 0.8s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ICON */
        .admin-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #212529, #6c757d);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 34px;
          margin: -70px auto 20px auto;
          box-shadow: 0 12px 30px rgba(0,0,0,0.35);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(33,37,41,0.6); }
          70% { box-shadow: 0 0 0 18px rgba(33,37,41,0); }
          100% { box-shadow: 0 0 0 0 rgba(33,37,41,0); }
        }

        /* BUTTON */
        .btn-gradient-admin {
          background: linear-gradient(135deg, #212529, #6c757d);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 30px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-gradient-admin:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.35);
        }
      `}</style>
    </>
  );
};

export default AdminLogin;