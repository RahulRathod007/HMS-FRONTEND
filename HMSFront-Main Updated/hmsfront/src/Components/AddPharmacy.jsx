// import React, { useState } from "react";
// import PharmacyService from "../Pages/PharmacyService";
// import Swal from "sweetalert2";

// const AddPharmacy = () => {
//   const [pharmacyData, setPharmacyData] = useState({
//     name: "",
//     stock: "",
//     price: "",
//     symptoms: "",
//   });

//   const handleChange = (e) => {
//     setPharmacyData({
//       ...pharmacyData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!pharmacyData.name.trim()) {
//       Swal.fire("Error", "Enter medicine name", "warning");
//       return;
//     }
//     if (!pharmacyData.stock.trim()) {
//       Swal.fire("Error", "Enter stock", "warning");
//       return;
//     }
//     if (!pharmacyData.price || pharmacyData.price <= 0) {
//       Swal.fire("Error", "Enter valid price", "warning");
//       return;
//     }

//     PharmacyService.CreatePharmacy(pharmacyData)
//       .then(() => {
//         Swal.fire("Success", "Medicine added successfully", "success");
//         setPharmacyData({
//           name: "",
//           stock: "",
//           price: "",
//           symptoms: "",
//         });
//       })
//       .catch(() => {
//         Swal.fire("Error", "Failed to add medicine", "error");
//       });
//   };

//   return (
//     <div className="container mt-4">
//       <div className="card shadow p-4">
//         <h4 className="text-center text-primary mb-3">
//           ➕ Add Pharmacy Medicine
//         </h4>

//         <form onSubmit={handleSubmit} className="row g-3">
//           <div className="col-md-6">
//             <input
//               type="text"
//               name="name"
//               className="form-control"
//               placeholder="Medicine Name"
//               value={pharmacyData.name}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="text"
//               name="stock"
//               className="form-control"
//               placeholder="Stock (100 tablets)"
//               value={pharmacyData.stock}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="number"
//               name="price"
//               className="form-control"
//               placeholder="Price ₹"
//               value={pharmacyData.price}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-md-6">
//             <input
//               type="text"
//               name="symptoms"
//               className="form-control"
//               placeholder="Symptoms"
//               value={pharmacyData.symptoms}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="col-12 text-end">
//             <button className="btn btn-success">Add Medicine</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddPharmacy;

import React, { useState } from "react";
import PharmacyService from "../Pages/PharmacyService";
import Swal from "sweetalert2";
import {
  FaCapsules,
  FaWarehouse,
  FaRupeeSign,
  FaNotesMedical,
} from "react-icons/fa";

const AddPharmacy = () => {
  const [pharmacyData, setPharmacyData] = useState({
    name: "",
    stock: "",
    price: "",
    symptoms: "",
  });

  const handleChange = (e) => {
    setPharmacyData({
      ...pharmacyData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!pharmacyData.name.trim()) {
      Swal.fire("Error", "Enter medicine name", "warning");
      return;
    }
    if (!pharmacyData.stock.trim()) {
      Swal.fire("Error", "Enter stock", "warning");
      return;
    }
    if (!pharmacyData.price || pharmacyData.price <= 0) {
      Swal.fire("Error", "Enter valid price", "warning");
      return;
    }

    PharmacyService.CreatePharmacy(pharmacyData)
      .then(() => {
        Swal.fire("Success", "Medicine added successfully", "success");
        setPharmacyData({
          name: "",
          stock: "",
          price: "",
          symptoms: "",
        });
      })
      .catch(() => {
        Swal.fire("Error", "Failed to add medicine", "error");
      });
  };

  return (
    <div
      className="min-vh-90 d-flex align-items-center justify-content-center px-3 "
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.08), rgba(25,135,84,0.08))",
      }}
    >
      <div
        className="card border-0 shadow-lg rounded-4 w-100"
        style={{ maxWidth: "720px" }}
      >
        {/* ===== HEADER ===== */}
        <div
          className="p-4 rounded-top-4 text-white"
          style={{
            background:
              "linear-gradient(135deg, rgba(13,110,253,1), rgba(25,135,84,1))",
          }}
        >
          <h4 className="fw-bold mb-1">Add Pharmacy Medicine</h4>
          <small className="opacity-75">
            Manage medicine inventory & availability
          </small>
        </div>

        {/* ===== FORM ===== */}
        <div className="p-4 bg-white rounded-bottom-4">
          <form onSubmit={handleSubmit} className="row g-4">
            {/* Medicine Name */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Medicine Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaCapsules />
                </span>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Paracetamol"
                  value={pharmacyData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Stock */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Stock</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaWarehouse />
                </span>
                <input
                  type="text"
                  name="stock"
                  className="form-control"
                  placeholder="100 tablets"
                  value={pharmacyData.stock}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Price */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Price</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaRupeeSign />
                </span>
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="₹ 50"
                  value={pharmacyData.price}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Symptoms */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Symptoms</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaNotesMedical />
                </span>
                <input
                  type="text"
                  name="symptoms"
                  className="form-control"
                  placeholder="Fever, Headache"
                  value={pharmacyData.symptoms}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* ACTION */}
            <div className="col-12 text-end">
              <button className="btn btn-success px-5 py-2 rounded-pill">
                Add Medicine
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPharmacy;
