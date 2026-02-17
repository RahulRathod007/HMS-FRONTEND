// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Heading from "../Pages/Heading";

// const DoctorLogin = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     if (!username || !password) {
//       Swal.fire({
//         icon: "warning",
//         title: "Missing Fields",
//         text: "Please fill all fields.",
//       });
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:8080/login", {
//         username,
//         password,
//         role: "doctor", // Hardcoded role for doctor
//       });
//       console.log(res.data);
//       const user = res.data;
//       localStorage.setItem("user", JSON.stringify(user));

//       Swal.fire({
//         icon: "success",
//         title: "Login Successful",
//         text: `Welcome ${user.name || username}`,
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       setTimeout(() => {
//         navigate("/doctor/dashboard"); // Redirect to doctor dashboard
//       }, 1500);
//     } catch (err) {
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
//           <h2 className="text-center mb-4 text-primary">Doctor Login</h2>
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

// export default DoctorLogin;

//UPDATED EMAIL AND MOBILE

// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Heading from "../Pages/Heading";

// const DoctorLogin = () => {
//   const [email, setEmail] = useState("");
//   const [contact, setContact] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     if (!email || !contact) {
//       Swal.fire("Missing Fields", "Please fill all fields", "warning");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:8080/login", {
//         email: email,
//         password: contact, // contact is treated as password in backend
//         role: "doctor",
//       });

//       localStorage.setItem("doctor", JSON.stringify(res.data));

//       Swal.fire({
//         icon: "success",
//         title: "Login Successful",
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       navigate("/doctor/dashboard");
//     } catch (error) {
//       Swal.fire("Login Failed", "Invalid doctor credentials", "error");
//     }
//   };

//   return (
//     <>
//       <Heading />

//       <div className="login-container mt-5">
//         <div className="login-card shadow p-4">
//           <h3 className="text-center text-primary mb-4">Doctor Login</h3>

//           <input
//             type="email"
//             placeholder="📧 Doctor Email"
//             className="form-control mb-3"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="📞 Contact Number"
//             className="form-control mb-3"
//             value={contact}
//             onChange={(e) => setContact(e.target.value)}
//           />

//           <button className="btn btn-primary w-100" onClick={handleLogin}>
//             Login
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default DoctorLogin;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Heading from "../Pages/Heading";
import { FaEnvelope, FaPhoneAlt, FaSignInAlt, FaUserMd } from "react-icons/fa";

const DoctorLogin = () => {
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const navigate = useNavigate();

  // 🔒 LOGIC UNCHANGED
  const handleLogin = async () => {
    if (!email || !contact) {
      Swal.fire("Missing Fields", "Please fill all fields", "warning");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/login", {
        email: email,
        password: contact,
        role: "doctor",
      });

      localStorage.setItem("doctor", JSON.stringify(res.data));

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/doctor/dashboard");
    } catch (error) {
      Swal.fire("Login Failed", "Invalid doctor credentials", "error");
    }
  };

  return (
    <>
      <Heading />

      {/* ===== BACKGROUND IMAGE ===== */}
      <div className="doctor-login-bg">
        <div className="overlay"></div>

        {/* ===== LOGIN CARD ===== */}
        <div className="doctor-login-card shadow-lg">
          {/* ICON */}
          <div className="doctor-login-icon">
            <FaUserMd />
          </div>

          <h4 className="text-center fw-bold text-primary mb-1">
            Doctor Login
          </h4>
          <p className="text-center text-muted mb-4">
            Access your clinical dashboard securely
          </p>

          {/* EMAIL */}
          <div className="input-group mb-3">
            <span className="input-group-text bg-primary text-white">
              <FaEnvelope />
            </span>
            <input
              type="email"
              className="form-control"
              placeholder="Doctor email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* CONTACT */}
          <div className="input-group mb-4">
            <span className="input-group-text bg-info text-white">
              <FaPhoneAlt />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Contact number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            className="btn btn-gradient-doctor w-100 fw-semibold"
            onClick={handleLogin}
          >
            <FaSignInAlt className="me-2" />
            Login
          </button>
        </div>
      </div>

      {/* ===== STYLES (UI ONLY) ===== */}
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow-x: hidden;
        }

        /* BACKGROUND IMAGE */
        .doctor-login-bg {
          width: 100vw;
          min-height: 100vh;
          padding-top: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url("https://images.unsplash.com/photo-1526256262350-7da7584cf5eb");
          background-size: cover;
          background-position: center;
          position: relative;
        }

        /* DARK OVERLAY */
        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            rgba(0, 0, 0, 0.55),
            rgba(0, 0, 0, 0.75)
          );
          z-index: 1;
        }

        /* GLASS CARD */
        .doctor-login-card {
          width: 380px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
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
        .doctor-login-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0d6efd, #20c997);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 34px;
          margin: -70px auto 20px auto;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(13,110,253,0.6); }
          70% { box-shadow: 0 0 0 15px rgba(13,110,253,0); }
          100% { box-shadow: 0 0 0 0 rgba(13,110,253,0); }
        }

        /* BUTTON */
        .btn-gradient-doctor {
          background: linear-gradient(135deg, #0d6efd, #20c997);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 30px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-gradient-doctor:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        }
      `}</style>
    </>
  );
};

export default DoctorLogin;