// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Heading from "../Pages/Heading";

// const ReceptionistLogin = () => {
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
//         role: "receptionist", // hardcoded role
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
//         navigate("/receptionist/dashboard");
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
//           <h2 className="text-center mb-4 text-primary">Receptionist Login</h2>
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

// export default ReceptionistLogin;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Heading from "../Pages/Heading";
import { FaUserTie, FaUser, FaLock, FaSignInAlt } from "react-icons/fa";

const ReceptionistLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔒 LOGIC UNCHANGED
  const handleLogin = async () => {
    if (!username || !password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all fields.",
      });
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/login", {
        username,
        password,
        role: "receptionist",
      });

      const user = res.data;
      localStorage.setItem("user", JSON.stringify(user));

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome ${user.name || username}`,
        timer: 1500,
        showConfirmButton: false,
      });

      setTimeout(() => {
        navigate("/receptionist/dashboard");
      }, 1500);
    } catch (err) {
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
      <div className="receptionist-bg">
        <div className="overlay"></div>

        {/* ===== LOGIN CARD ===== */}
        <div className="receptionist-card shadow-lg">
          {/* ICON */}
          <div className="receptionist-icon">
            <FaUserTie />
          </div>

          <h4 className="text-center fw-bold text-secondary mb-1">
            Receptionist Login
          </h4>
          <p className="text-center text-muted mb-4">
            Access front desk operations securely
          </p>

          {/* USERNAME */}
          <div className="input-group mb-3">
            <span className="input-group-text bg-warning text-white">
              <FaUser />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group mb-4">
            <span className="input-group-text bg-danger text-white">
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
            className="btn btn-gradient-receptionist w-100 fw-semibold"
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

        /* BACKGROUND */
        .receptionist-bg {
          width: 100vw;
          min-height: 100vh;
          padding-top: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url("https://images.pexels.com/photos/7108318/pexels-photo-7108318.jpeg");
          background-size: cover;
          background-position: center;
          position: relative;
        }

        /* OVERLAY */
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
        .receptionist-card {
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
        .receptionist-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f97304, #ffc107);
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
          0% { box-shadow: 0 0 0 0 rgba(253,126,20,0.6); }
          70% { box-shadow: 0 0 0 15px rgba(253,126,20,0); }
          100% { box-shadow: 0 0 0 0 rgba(253,126,20,0); }
        }

        /* BUTTON */
        .btn-gradient-receptionist {
          background: linear-gradient(135deg, #fd7e14, #ffc107);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 30px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-gradient-receptionist:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        }
      `}</style>
    </>
  );
};

export default ReceptionistLogin;