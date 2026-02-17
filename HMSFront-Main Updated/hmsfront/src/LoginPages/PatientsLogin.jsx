// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import Heading from "../Pages/Heading";

// const PatientsLogin = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   // Default role set to 'patient'
//   const role = "patient"; // Directly setting the role to 'patient'

//   // Function to validate the username and password
//   const validate = () => {
//     // Validate username: should not contain digits
//     if (/\d/.test(username)) {
//       Swal.fire({
//         icon: "error",
//         title: "Invalid Username",
//         text: "Username should not contain numbers.",
//       });
//       return false; // Return false to prevent further execution
//     }

//     // Validate password: should only contain digits and must be 10 digits long (e.g., phone number)
//     if (/\D/.test(password)) {
//       Swal.fire({
//         icon: "error",
//         title: "Invalid Password",
//         text: "Password must contain only numbers.",
//       });
//       return false; // Return false to prevent further execution
//     }
//     if (password.length !== 10) {
//       Swal.fire({
//         icon: "error",
//         title: "Invalid Password",
//         text: "Password must be exactly 10 digits.",
//       });
//       return false;
//     }

//     return true; // Everything is valid
//   };

//   const handleLogin = async () => {
//     // Check if any field is empty
//     if (!username.trim() || !password.trim()) {
//       Swal.fire({
//         icon: "warning",
//         title: "Missing Fields",
//         text: "Please fill all fields.",
//       });
//       return;
//     }

//     // Validate the username and password
//     if (!validate()) return; // If validation fails, stop the login process

//     try {
//       const res = await axios.post("http://localhost:8080/login", {
//         username,
//         password,
//         role,
//       });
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
//         // Redirect to the patient dashboard
//         navigate("/patient/dashboard");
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
//         <div className="login-card shadow p-4 position-fixed">
//           <h2 className="text-center mb-4 text-primary">Patients Login</h2>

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

//           <button onClick={handleLogin} className="btn btn-primary w-100 mb-3">
//             🔐 Login
//           </button>

//           {/* 👇 Register Link */}
//           <div className="text-center">
//             <span className="text-muted">New to Lifeline? </span>
//             <Link to="/register-patient" className="text-primary fw-semibold">
//               Register Here
//             </Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default PatientsLogin;

// UPDATED AFTER EMAIL MOBILE PASS

// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import Heading from "../Pages/Heading";

// const PatientsLogin = () => {
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     if (!email || !mobile) {
//       Swal.fire("Missing Fields", "Please fill all fields", "warning");
//       return;
//     }

//     if (!/^\d{10}$/.test(mobile)) {
//       Swal.fire("Invalid Mobile", "Mobile must be 10 digits", "error");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:8080/login", {
//         email: email,
//         password: mobile, // mobile used as password
//         role: "patient",
//       });

//       localStorage.setItem("patient", JSON.stringify(res.data));

//       Swal.fire({
//         icon: "success",
//         title: "Login Successful",
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       navigate("/patient/dashboard");
//     } catch (error) {
//       Swal.fire("Login Failed", "Invalid patient credentials", "error");
//     }
//   };

//   return (
//     <>
//       <Heading />

//       <div className="login-container mt-5">
//         <div className="login-card shadow p-4">
//           <h3 className="text-center text-primary mb-4">Patient Login</h3>

//           <input
//             type="email"
//             placeholder="📧 Email"
//             className="form-control mb-3"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="📱 Mobile Number"
//             className="form-control mb-3"
//             value={mobile}
//             onChange={(e) => setMobile(e.target.value)}
//           />

//           <button className="btn btn-primary w-100 mb-3" onClick={handleLogin}>
//             Login
//           </button>

//           <div className="text-center">
//             <span>New Patient? </span>
//             <Link to="/register-patient">Register Here</Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default PatientsLogin;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import Heading from "../Pages/Heading";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaSignInAlt,
  FaUserPlus,
  FaHeartbeat,
  FaArrowLeft,
} from "react-icons/fa";

const PatientsLogin = () => {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  // ✅ OLD LOGIC (UNCHANGED)
  const handleLogin = async () => {
    if (!email || !mobile) {
      Swal.fire("Missing Fields", "Please fill all fields", "warning");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      Swal.fire("Invalid Mobile", "Mobile must be 10 digits", "error");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/login", {
        email: email,
        password: mobile,
        role: "patient",
      });

      localStorage.setItem("patient", JSON.stringify(res.data));

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/patient/dashboard");
    } catch (error) {
      Swal.fire("Login Failed", "Invalid patient credentials", "error");
    }
  };

  return (
    <>
      <Heading />

      {/* ===== BACKGROUND IMAGE WRAPPER ===== */}
      <div className="login-bg-img">
        <div className="overlay"></div>

        {/* ===== LOGIN CARD ===== */}
        <div className="login-card-glass shadow-lg">
          {/* ICON */}
          <div className="login-icon">
            <FaHeartbeat />
          </div>

          <h4 className="text-center fw-bold text-primary mb-1">
            Patient Login
          </h4>
          <p className="text-center text-muted mb-4">
            Access your medical records securely
          </p>

          {/* EMAIL */}
          <div className="input-group mb-3">
            <span className="input-group-text bg-primary text-white">
              <FaEnvelope />
            </span>
            <input
              type="email"
              className="form-control"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* MOBILE */}
          <div className="input-group mb-4">
            <span className="input-group-text bg-success text-white">
              <FaPhoneAlt />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            className="btn btn-gradient w-100 fw-semibold"
            onClick={handleLogin}
          >
            <FaSignInAlt className="me-2" />
            Login
          </button>

          {/* REGISTER */}
          <div className="text-center mt-4">
            <span className="text-muted">New Patient?</span>
            <Link
              to="/register-patient"
              className="ms-1 fw-semibold text-primary text-decoration-none"
            >
              <FaUserPlus className="me-1" />
              Register Here
            </Link>
          </div>

          {/* BACK */}
          <div className="text-center mt-3">
            <button
              className="btn btn-link text-decoration-none text-secondary"
              onClick={() => navigate("/")}
            >
              <FaArrowLeft /> Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* ===== STYLES ===== */}
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow-x: hidden;
        }

        /* BACKGROUND IMAGE */
        .login-bg-img {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url("https://images.pexels.com/photos/7563452/pexels-photo-7563452.jpeg");
          background-size: cover;
          background-position: center;
          position: relative;
          padding-top: 120px;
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
        .login-card-glass {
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
        .login-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #42a5f5, #26c6da);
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
          0% { box-shadow: 0 0 0 0 rgba(66,165,245,0.6); }
          70% { box-shadow: 0 0 0 15px rgba(66,165,245,0); }
          100% { box-shadow: 0 0 0 0 rgba(66,165,245,0); }
        }

        /* GRADIENT BUTTON */
        .btn-gradient {
          background: linear-gradient(135deg, #42a5f5, #7e57c2);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 30px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-gradient:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        }
      `}</style>
    </>
  );
};

export default PatientsLogin;