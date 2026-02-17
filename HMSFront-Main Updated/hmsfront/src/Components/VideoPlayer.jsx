// import React from "react";
// import heroImg from "../assets/Doctors.jpg";
// import {
//   FaHospitalAlt,
//   FaUserMd,
//   FaHeartbeat,
//   FaStar,
//   FaArrowRight,
// } from "react-icons/fa";
// import Heading from "../Pages/Heading";

// const VideoPlayer = () => {
//   return (
//     <>
//       <Heading />

//       {/* ===== HERO SECTION ===== */}
//       <section
//         className="min-vh-100 d-flex align-items-center"
//         style={{
//           background:
//             "linear-gradient(135deg, rgba(13, 109, 253, 0.81), rgba(103, 16, 242, 0.64))",
//           paddingTop: "100px",
//         }}
//       >
//         <div className="container-fluid px-0">
//           <div className="row align-items-center gy-5 mx-0">
//             {/* TEXT */}
//             <div className="col-lg-6 text-white px-5">
//               <h1 className="display-4 fw-bold mb-3">Lifeline Hospital</h1>
//               <p className="fs-5 opacity-75">
//                 Smart healthcare powered by technology. Book appointments,
//                 manage records, and connect with expert doctors — all in one
//                 place.
//               </p>

//               <div className="d-flex gap-3 mt-4 flex-wrap">
//                 <a
//                   href="/patientslogin"
//                   className="btn btn-light btn-lg px-4 shadow"
//                 >
//                   Get Started <FaArrowRight className="ms-2" />
//                 </a>
//                 <a href="/About" className="btn btn-outline-light btn-lg px-4">
//                   Learn More
//                 </a>
//               </div>

//               {/* STATS */}
//               <div className="row mt-5">
//                 <Stat title="10,000+" label="Patients Served" />
//                 <Stat title="100+" label="Expert Doctors" />
//                 <Stat title="25+" label="Years Experience" />
//               </div>
//             </div>

//             {/* IMAGE */}
//             <div className="col-lg-6 text-center px-5">
//               <img
//                 src={heroImg}
//                 alt="Doctors"
//                 className="img-fluid rounded-4 shadow-lg"
//                 style={{ maxHeight: "420px" }}
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ===== ABOUT SECTION ===== */}
//       <section className="py-5 bg-light">
//         <div className="container-fluid px-0">
//           <div className="row align-items-center gy-5 mx-0">
//             <div className="col-md-6 px-5">
//               <img
//                 src="https://img.freepik.com/free-photo/modern-medical-facility_23-2148981265.jpg"
//                 alt="Hospital"
//                 className="img-fluid rounded-4 shadow"
//               />
//             </div>
//             <div className="col-md-6 px-5">
//               <h2 className="fw-bold text-primary mb-3">Who We Are</h2>
//               <p className="text-muted">
//                 Lifeline Hospital combines compassionate care with modern
//                 technology. Our Health Management System simplifies everything —
//                 from appointments to prescriptions.
//               </p>
//               <p className="text-muted">
//                 We deliver reliable, transparent, and patient-first healthcare
//                 experiences.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ===== FEATURES ===== */}
//       <section className="py-5">
//         <div className="container-fluid px-5">
//           <h2 className="text-center fw-bold text-success mb-5">
//             Why Choose Lifeline
//           </h2>

//           <div className="row g-4">
//             <Feature
//               icon={<FaHospitalAlt />}
//               title="Modern Infrastructure"
//               text="Advanced facilities with cutting-edge medical equipment."
//               color="info"
//             />
//             <Feature
//               icon={<FaUserMd />}
//               title="Specialist Doctors"
//               text="Certified doctors with proven expertise."
//               color="danger"
//             />
//             <Feature
//               icon={<FaHeartbeat />}
//               title="Patient-Centric Care"
//               text="Your comfort and privacy always come first."
//               color="warning"
//             />
//             <Feature
//               icon={<FaStar />}
//               title="Trusted by Thousands"
//               text="Highly rated by patients for service excellence."
//               color="success"
//             />
//           </div>
//         </div>
//       </section>

//       {/* ===== CTA ===== */}
//       <section
//         className="py-5 text-white text-center"
//         style={{
//           background:
//             "linear-gradient(135deg, rgba(25,135,84,0.95), rgba(32,201,151,0.95))",
//         }}
//       >
//         <div className="container-fluid px-0">
//           <h2 className="fw-bold mb-3">24/7 Healthcare Support</h2>
//           <p className="opacity-75">
//             Book your appointment today and experience world-class healthcare.
//           </p>
//           <a
//             href="/patientslogin"
//             className="btn btn-light btn-lg px-5 mt-3 shadow"
//           >
//             Book Appointment
//           </a>
//         </div>
//       </section>

//       {/* ===== FOOTER ===== */}
//       <footer className="bg-dark text-white pt-5 pb-3">
//         <div className="container-fluid px-5">
//           <div className="row gy-4">
//             <div className="col-md-4">
//               <h5 className="fw-bold">Lifeline Hospital</h5>
//               <p className="small opacity-75">
//                 Delivering trusted healthcare with compassion and innovation.
//               </p>
//             </div>

//             <div className="col-md-4">
//               <h5 className="fw-bold">Quick Links</h5>
//               <ul className="list-unstyled small">
//                 <li>
//                   <a
//                     href="/patientslogin"
//                     className="text-white text-decoration-none"
//                   >
//                     Patient Login
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="/doctorlogin"
//                     className="text-white text-decoration-none"
//                   >
//                     Doctor Login
//                   </a>
//                 </li>
//                 <li>
//                   <a href="/About" className="text-white text-decoration-none">
//                     About Us
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             <div className="col-md-4">
//               <h5 className="fw-bold">Contact</h5>
//               <p className="small opacity-75 mb-1">📧 contact@lifeline.com</p>
//               <p className="small opacity-75 mb-1">📞 +91 9527732781</p>
//               <p className="small opacity-75">📍 Pune, Maharashtra</p>
//             </div>
//           </div>

//           <hr className="border-secondary mt-4" />
//           <div className="text-center small opacity-75">
//             © {new Date().getFullYear()} Lifeline Hospital. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default VideoPlayer;

// /* ===== COMPONENTS ===== */

// const Stat = ({ title, label }) => (
//   <div className="col-4">
//     <h3 className="fw-bold">{title}</h3>
//     <small className="opacity-75">{label}</small>
//   </div>
// );

// const Feature = ({ icon, title, text, color }) => (
//   <div className="col-md-3">
//     <div className="card border-0 shadow-sm h-100 text-center p-4 feature-card">
//       <div className={`text-${color} mb-3 fs-1`}>{icon}</div>
//       <h6 className="fw-bold">{title}</h6>
//       <p className="text-muted small">{text}</p>
//     </div>
//   </div>
// );

import React from "react";
import Heading from "../Pages/Heading";
import {
  FaUserMd,
  FaUserInjured,
  FaHospital,
  FaFileInvoice,
  FaPills,
  FaFlask,
  FaShieldAlt,
  FaChartLine,
} from "react-icons/fa";
import heroVideo from "../assets/hospital.mp4";

const VideoPlayer = () => {
  return (
    <>
      <Heading />

      {/* ================= INTERNAL CSS ================= */}
      <style>{`
        body {
          scroll-behavior: smooth;
        }

        .hero-wrapper {
          position: relative;
          height: 100vh;
          overflow: hidden;
        }

        .hero-video {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
        }

        .hero-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(15, 23, 42, 0.95),
            rgba(37, 99, 235, 0.75)
          );
          z-index: 2;
        }

        .hero-content {
          position: relative;
          z-index: 3;
          height: 100%;
          display: flex;
          align-items: center;
          padding: 0 5vw;
        }

        .fade-slide {
          animation: fadeSlide 1.2s ease forwards;
        }

        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .floating-card {
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(14px);
          border-radius: 20px;
          padding: 22px;
          border: 1px solid rgba(255,255,255,0.25);
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .section {
          padding: 90px 5vw;
        }

        .reveal {
          animation: reveal 1s ease forwards;
        }

        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .timeline-step {
          border-left: 3px solid #2563eb;
          padding-left: 24px;
          margin-bottom: 32px;
        }

        .footer {
          background: #020617;
          color: #cbd5f5;
          padding: 80px 5vw 40px;
        }

        .footer h6 {
          color: white;
          margin-bottom: 16px;
        }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="hero-wrapper">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="hero-gradient"></div>

        <div className="hero-content">
          <div className="row w-100">
            <div className="col-lg-6 text-white fade-slide">
              <h1 className="display-3 fw-bold mb-4">
                Hospital Management <br /> Re-Engineered
              </h1>
              <p className="fs-5 opacity-75 mb-4">
                A next-generation HMS platform designed for hospitals, doctors,
                staff, and patients — seamless, secure and scalable.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <a href="/patientslogin" className="btn btn-light btn-lg px-5">
                  Patient Portal
                </a>
                <a
                  href="/doctorlogin"
                  className="btn btn-outline-light btn-lg px-5"
                >
                  Doctor Portal
                </a>
              </div>
            </div>

            {/* FLOATING STATS */}
            <div className="col-lg-6 d-none d-lg-grid gap-4">
              <div className="floating-card text-white">
                <FaUserInjured size={28} />{" "}
                <strong className="ms-2">10,000+</strong>
                <div className="opacity-75 small">Patients Managed</div>
              </div>

              <div className="floating-card text-white">
                <FaUserMd size={28} /> <strong className="ms-2">100+</strong>
                <div className="opacity-75 small">Doctors Onboarded</div>
              </div>

              <div className="floating-card text-white">
                <FaHospital size={28} /> <strong className="ms-2">25+</strong>
                <div className="opacity-75 small">Years Healthcare Trust</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HMS FLOW ================= */}
      <section className="section bg-light">
        <h2 className="text-center fw-bold mb-5 reveal">
          Complete HMS Workflow
        </h2>

        <div className="row">
          <div className="col-md-6 reveal">
            <div className="timeline-step">
              <h5>
                <FaUserInjured className="me-2 text-primary" /> Patient
                Registration
              </h5>
              <p className="text-muted">
                Centralized patient onboarding & digital records.
              </p>
            </div>

            <div className="timeline-step">
              <h5>
                <FaUserMd className="me-2 text-danger" /> Doctor Consultation
              </h5>
              <p className="text-muted">
                Appointments, prescriptions & diagnosis.
              </p>
            </div>

            <div className="timeline-step">
              <h5>
                <FaFlask className="me-2 text-success" /> Lab & Tests
              </h5>
              <p className="text-muted">Integrated diagnostics & reports.</p>
            </div>
          </div>

          <div className="col-md-6 reveal">
            <div className="timeline-step">
              <h5>
                <FaPills className="me-2 text-warning" /> Pharmacy
              </h5>
              <p className="text-muted">Medicine inventory & billing sync.</p>
            </div>

            <div className="timeline-step">
              <h5>
                <FaFileInvoice className="me-2 text-info" /> Billing
              </h5>
              <p className="text-muted">
                Automated invoices & payment tracking.
              </p>
            </div>

            <div className="timeline-step">
              <h5>
                <FaShieldAlt className="me-2 text-dark" /> Security
              </h5>
              <p className="text-muted">
                HIPAA-grade security & access control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ANALYTICS ================= */}
      <section className="section text-white" style={{ background: "#020617" }}>
        <div className="row align-items-center">
          <div className="col-md-6 reveal">
            <h2 className="fw-bold mb-3">Hospital Intelligence Dashboard</h2>
            <p className="opacity-75">
              Real-time analytics for hospital admins — revenue, patients,
              doctors, inventory and operations.
            </p>
          </div>

          <div className="col-md-6 reveal">
            <div className="floating-card text-white">
              <FaChartLine size={40} />
              <p className="mt-3 mb-0">Live Operational Insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="row gy-4">
          <div className="col-md-4">
            <h6>Lifeline HMS</h6>
            <p className="small">
              An enterprise-grade Hospital Management System built for modern
              healthcare organizations.
            </p>
          </div>

          <div className="col-md-2">
            <h6>Portals</h6>
            <span className="d-block">Patient</span>
            <span className="d-block">Doctor</span>
            <span className="d-block">Admin</span>
            <span className="d-block">Reception</span>
          </div>

          <div className="col-md-3">
            <h6>Modules</h6>
            <span className="d-block">Appointments</span>
            <span className="d-block">Pharmacy</span>
            <span className="d-block">Billing</span>
            <span className="d-block">Lab Tests</span>
          </div>

          <div className="col-md-3">
            <h6>Contact</h6>
            <span className="d-block">📍 Pune, Maharashtra</span>
            <span className="d-block">📞 +91 95277 32781</span>
            <span className="d-block">📧 contact@lifeline.com</span>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="text-center small">
          © {new Date().getFullYear()} Lifeline HMS · All Rights Reserved
        </div>
      </footer>
    </>
  );
};

export default VideoPlayer;
