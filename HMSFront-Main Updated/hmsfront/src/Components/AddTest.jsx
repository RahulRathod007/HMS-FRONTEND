// import React, { useState } from "react";
// import TestService from "../Pages/TestService";
// import Swal from "sweetalert2";

// const AddTest = () => {
//   const [test, setTest] = useState({
//     test_name: "",
//     fees: "", // ✅ fixed spelling from fess to fees
//     description: "",
//     category: "",
//   });

//   const handleChange = (e) => {
//     setTest({ ...test, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     TestService.createTest(test)
//       .then(() => {
//         Swal.fire({
//           icon: "success",
//           title: "Success",
//           text: "Test added successfully!",
//         });
//         setTest({ test_name: "", fees: "", description: "", category: "" });
//       })
//       .catch((err) => {
//         console.error("Error adding test", err);
//         Swal.fire({
//           icon: "error",
//           title: "Failed",
//           text: "Could not add test. Please try again.",
//         });
//       });
//   };

//   return (
//     <div className="container mt-4">
//       <div className="card shadow">
//         <div className="card-header bg-primary text-white">
//           <h4>Add Lab Test</h4>
//         </div>
//         <div className="card-body">
//           <form onSubmit={handleSubmit}>
//             <div className="mb-3">
//               <label className="form-label">Test Name</label>
//               <input
//                 type="text"
//                 name="test_name"
//                 value={test.test_name}
//                 onChange={handleChange}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Fees</label>
//               <input
//                 type="number"
//                 name="fees" // ✅ use "fees" not "fess"
//                 value={test.fees}
//                 onChange={handleChange}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Description</label>
//               <textarea
//                 name="description"
//                 value={test.description}
//                 onChange={handleChange}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Category</label>
//               <input
//                 type="text"
//                 name="category"
//                 value={test.category}
//                 onChange={handleChange}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <button type="submit" className="btn btn-success">
//               Add Test
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddTest;

import React, { useState } from "react";
import TestService from "../Pages/TestService";
import Swal from "sweetalert2";
import {
  FaFlask,
  FaRupeeSign,
  FaAlignLeft,
  FaTags,
  FaPlusCircle,
} from "react-icons/fa";

const AddTest = () => {
  const [test, setTest] = useState({
    test_name: "",
    fees: "",
    description: "",
    category: "",
  });

  const handleChange = (e) => {
    setTest({ ...test, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    TestService.createTest(test)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Test Added",
          text: "Lab test added successfully!",
          timer: 1800,
          showConfirmButton: false,
        });
        setTest({ test_name: "", fees: "", description: "", category: "" });
      })
      .catch(() => {
        Swal.fire("Error", "Could not add test. Try again.", "error");
      });
  };

  return (
    <div className="container py-4">
      <div
        className="card border-0 mx-auto"
        style={{
          maxWidth: "720px",
          borderRadius: "18px",
          boxShadow: "0 20px 45px rgba(0,0,0,0.12)",
          animation: "fadeUp 0.6s ease",
        }}
      >
        {/* HEADER */}
        <div
          className="text-white text-center py-4"
          style={{
            borderTopLeftRadius: "18px",
            borderTopRightRadius: "18px",
            background: "linear-gradient(135deg, #2563eb, #1e40af)",
          }}
        >
          <FaFlask size={34} className="mb-2" />
          <h4 className="fw-bold mb-0">Add Laboratory Test</h4>
          <small className="opacity-75">
            Manage diagnostic tests efficiently
          </small>
        </div>

        {/* BODY */}
        <div className="card-body p-4 p-md-5 bg-light">
          <form onSubmit={handleSubmit} className="row g-4">
            {/* Test Name */}
            <div className="col-12">
              <label className="fw-semibold mb-1">
                <FaFlask className="me-2 text-primary" />
                Test Name
              </label>
              <input
                type="text"
                name="test_name"
                value={test.test_name}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="e.g. Blood Sugar Test"
                required
              />
            </div>

            {/* Fees */}
            <div className="col-md-6">
              <label className="fw-semibold mb-1">
                <FaRupeeSign className="me-2 text-success" />
                Fees (₹)
              </label>
              <input
                type="number"
                name="fees"
                value={test.fess}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="e.g. 500"
                required
              />
            </div>

            {/* Category */}
            <div className="col-md-6">
              <label className="fw-semibold mb-1">
                <FaTags className="me-2 text-warning" />
                Category
              </label>
              <input
                type="text"
                name="category"
                value={test.category}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="e.g. Pathology"
                required
              />
            </div>

            {/* Description */}
            <div className="col-12">
              <label className="fw-semibold mb-1">
                <FaAlignLeft className="me-2 text-secondary" />
                Description
              </label>
              <textarea
                name="description"
                value={test.description}
                onChange={handleChange}
                className="form-control"
                rows="4"
                placeholder="Short description about the test"
                required
              />
            </div>

            {/* SUBMIT */}
            <div className="col-12 text-center mt-3">
              <button
                type="submit"
                className="btn btn-lg px-5 text-white"
                style={{
                  background: "linear-gradient(135deg, #22c55e, #16a34a)",
                  borderRadius: "30px",
                  boxShadow: "0 10px 25px rgba(34,197,94,0.4)",
                }}
              >
                <FaPlusCircle className="me-2" />
                Add Test
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* INLINE ANIMATION */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .form-control:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 0.15rem rgba(37,99,235,.25);
          }
        `}
      </style>
    </div>
  );
};

export default AddTest;
