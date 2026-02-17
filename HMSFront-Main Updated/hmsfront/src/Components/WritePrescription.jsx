// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";

// import PharmacyService from "../Pages/PharmacyService";
// import CheckupService from "../CheckupService";
// import BillingService from "../BillingService";
// import AppointmentService from "../AppointmentService";

// const WritePrescription = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();

//   const appointmentId = Number(state?.appointment_id);
//   const patientId = Number(state?.patient_id);
//   const patientName = state?.patient_name;

//   const [symptoms, setSymptoms] = useState("");
//   const [pharmacyList, setPharmacyList] = useState([]);
//   const [medicines, setMedicines] = useState([
//     { name: "", price: 0, qty: 1, total: 0 },
//   ]);
//   const [discount, setDiscount] = useState(0);
//   const [loading, setLoading] = useState(false);

//   // 🔹 LOAD MEDICINES
//   useEffect(() => {
//     if (!appointmentId || !patientId) {
//       Swal.fire("Error", "Invalid appointment data", "error");
//       navigate("/doctor/dashboard");
//       return;
//     }

//     PharmacyService.getPharmacy()
//       .then((res) => setPharmacyList(res.data || []))
//       .catch(() => Swal.fire("Error", "Failed to load medicines", "error"));
//   }, [appointmentId, patientId, navigate]);

//   // 🔹 MEDICINE LOGIC
//   const updateMedicine = (index, field, value) => {
//     const copy = [...medicines];
//     copy[index][field] = value;

//     if (field === "name") {
//       const med = pharmacyList.find((m) => m.name === value);
//       copy[index].price = med ? Number(med.price) : 0;
//     }

//     copy[index].total = copy[index].price * copy[index].qty;
//     setMedicines(copy);
//   };

//   const addMedicine = () => {
//     setMedicines([...medicines, { name: "", price: 0, qty: 1, total: 0 }]);
//   };

//   const totalAmount = medicines.reduce((sum, m) => sum + m.total, 0);
//   const netAmount = totalAmount - (totalAmount * discount) / 100;

//   // 🔹 SUBMIT PRESCRIPTION
//   const handleSubmit = async () => {
//     if (!symptoms.trim()) {
//       Swal.fire("Error", "Please enter symptoms", "error");
//       return;
//     }

//     try {
//       setLoading(true);

//       // 1️⃣ CREATE PRESCRIPTION
//       await CheckupService.CreatePrescription({
//         appointment_id: appointmentId,
//         patient_id: patientId,
//         symptoms,
//         medicine: medicines
//           .filter((m) => m.name)
//           .map((m) => `${m.name} x${m.qty}`)
//           .join(", "),
//         total_bill: Number(netAmount),
//       });

//       // 2️⃣ CREATE BILL
//       await BillingService.CreateBill({
//         patients_id: patientId,
//         appointment_id: appointmentId,
//         total_amount: Number(netAmount),
//         discount: Number(discount),
//         payment_Status: "Pending",
//         payment_mode: "Cash",
//       });

//       // 3️⃣ FETCH APPOINTMENT (IMPORTANT)
//       const res = await AppointmentService.getAppointment();
//       const current = res.data.find(
//         (a) => (a.appointment_id || a.appointmentId) === appointmentId,
//       );

//       // 4️⃣ UPDATE APPOINTMENT → COMPLETED (FULL DATA)
//       await AppointmentService.updateAppointment(appointmentId, {
//         appointmentDate: current.appointment_date || current.appointmentDate,
//         time: current.time,
//         status: "Completed",
//       });

//       Swal.fire("Success", "Prescription completed successfully", "success");

//       navigate("/doctor/dashboard");
//     } catch (err) {
//       console.error(err);
//       Swal.fire(
//         "Error",
//         "Prescription saved but appointment update failed",
//         "warning",
//       );
//       navigate("/doctor/dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container my-5">
//       <div className="p-4 mb-4 bg-success text-white rounded-4 shadow">
//         <h4>🩺 Write Prescription</h4>
//         <p>
//           Patient: <b>{patientName}</b> | Appointment #{appointmentId}
//         </p>
//       </div>

//       <div className="row g-4">
//         <div className="col-lg-8">
//           <div className="card shadow">
//             <div className="card-body">
//               <h5>Symptoms</h5>
//               <textarea
//                 className="form-control mb-3"
//                 value={symptoms}
//                 onChange={(e) => setSymptoms(e.target.value)}
//               />

//               <h5>Medicines</h5>
//               <table className="table">
//                 <thead>
//                   <tr>
//                     <th>Medicine</th>
//                     <th>Price</th>
//                     <th>Qty</th>
//                     <th>Total</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {medicines.map((m, i) => (
//                     <tr key={i}>
//                       <td>
//                         <input
//                           list="meds"
//                           className="form-control"
//                           value={m.name}
//                           onChange={(e) =>
//                             updateMedicine(i, "name", e.target.value)
//                           }
//                         />
//                       </td>
//                       <td>₹{m.price}</td>
//                       <td>
//                         <input
//                           type="number"
//                           min="1"
//                           className="form-control"
//                           value={m.qty}
//                           onChange={(e) =>
//                             updateMedicine(i, "qty", Number(e.target.value))
//                           }
//                         />
//                       </td>
//                       <td>₹{m.total}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>

//               <button className="btn btn-outline-primary" onClick={addMedicine}>
//                 + Add Medicine
//               </button>

//               <datalist id="meds">
//                 {pharmacyList.map((m) => (
//                   <option key={m.medicine_id} value={m.name} />
//                 ))}
//               </datalist>
//             </div>
//           </div>
//         </div>

//         <div className="col-lg-4">
//           <div className="card shadow">
//             <div className="card-body">
//               <h5>💳 Bill Summary</h5>

//               <p>Total: ₹{totalAmount}</p>

//               <input
//                 type="number"
//                 className="form-control mb-2"
//                 placeholder="Discount %"
//                 value={discount}
//                 onChange={(e) => setDiscount(Number(e.target.value))}
//               />

//               <h5 className="text-success">
//                 Net Payable: ₹{netAmount.toFixed(2)}
//               </h5>

//               <button
//                 className="btn btn-success w-100 mt-3"
//                 disabled={loading}
//                 onClick={handleSubmit}
//               >
//                 {loading ? "Processing..." : "Submit Prescription"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WritePrescription;

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  FaTrash,
  FaPlusCircle,
  FaPills,
  FaVials,
  FaNotesMedical,
  FaMoneyBillWave,
} from "react-icons/fa";

import PharmacyService from "../Pages/PharmacyService";
import TestsService from "../Pages/TestService";
import CheckupService from "../CheckupService";
import BillingService from "../BillingService";
import AppointmentService from "../AppointmentService";

const WritePrescription = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const appointmentId = Number(state?.appointment_id);
  const patientId = Number(state?.patient_id);
  const patientName = state?.patient_name;

  const [symptoms, setSymptoms] = useState("");
  const [pharmacyList, setPharmacyList] = useState([]);
  const [testsList, setTestsList] = useState([]);

  const [medicines, setMedicines] = useState([
    { name: "", price: 0, qty: 1, total: 0 },
  ]);
  const [tests, setTests] = useState([{ name: "" }]);

  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    if (!appointmentId || !patientId) {
      Swal.fire("Error", "Invalid appointment data", "error");
      navigate("/doctor/dashboard");
      return;
    }

    PharmacyService.getPharmacy().then((res) =>
      setPharmacyList(res.data || []),
    );

    TestsService.getAllTests().then((res) => {
      // ✅ NORMALIZE TEST NAME (IMPORTANT FIX)
      const normalized = (res.data || []).map((t) => ({
        id: t.testId || t.test_id || t.id,
        name: t.testName || t.test_name || t.name,
      }));
      setTestsList(normalized);
    });
  }, [appointmentId, patientId, navigate]);

  /* ================= MEDICINES ================= */
  const updateMedicine = (i, field, value) => {
    const copy = [...medicines];
    copy[i][field] = value;

    if (field === "name") {
      const med = pharmacyList.find((m) => m.name === value);
      copy[i].price = med ? Number(med.price) : 0;
    }

    copy[i].total = copy[i].price * copy[i].qty;
    setMedicines(copy);
  };

  const addMedicine = () =>
    setMedicines([...medicines, { name: "", price: 0, qty: 1, total: 0 }]);

  const removeMedicine = (i) =>
    setMedicines(medicines.filter((_, index) => index !== i));

  /* ================= TESTS ================= */
  const updateTest = (i, value) => {
    const copy = [...tests];
    copy[i].name = value;
    setTests(copy);
  };

  const addTest = () => setTests([...tests, { name: "" }]);
  const removeTest = (i) => setTests(tests.filter((_, index) => index !== i));

  /* ================= BILL ================= */
  const totalAmount = medicines.reduce((sum, m) => sum + m.total, 0);
  const netAmount = totalAmount - (totalAmount * discount) / 100;

  /* ================= SUBMIT ================= */
  const handleSubmit = async () => {
    if (!symptoms.trim()) {
      Swal.fire("Error", "Please enter symptoms", "error");
      return;
    }

    try {
      setLoading(true);

      await CheckupService.CreatePrescription({
        appointment_id: appointmentId,
        patient_id: patientId,
        symptoms,
        medicine: medicines
          .filter((m) => m.name)
          .map((m) => `${m.name} x${m.qty}`)
          .join(", "),
        tests_suggested: tests
          .filter((t) => t.name)
          .map((t) => t.name)
          .join(", "),
        total_bill: Number(netAmount),
      });

      await BillingService.CreateBill({
        patients_id: patientId,
        appointment_id: appointmentId,
        total_amount: Number(netAmount),
        discount: Number(discount),
        payment_Status: "Pending",
        payment_mode: "Cash",
      });

      const res = await AppointmentService.getAppointment();
      const current = res.data.find(
        (a) => (a.appointment_id || a.appointmentId) === appointmentId,
      );

      await AppointmentService.updateAppointment(appointmentId, {
        appointmentDate: current.appointment_date || current.appointmentDate,
        time: current.time,
        status: "Completed",
      });

      Swal.fire("Success", "Prescription completed", "success");
      navigate("/doctor/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5 bg-gradient">
      {/* HEADER */}
      <div className="card shadow-lg border-0 mb-4">
        <div
          className="card-body text-white rounded"
          style={{ background: "linear-gradient(135deg,#198754,#20c997)" }}
        >
          <h4>🩺 Write Prescription</h4>
          <p className="mb-0">
            Patient: <b>{patientName}</b> | Appointment #{appointmentId}
          </p>
        </div>
      </div>

      {/* SYMPTOMS */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-header bg-primary text-white">
          <FaNotesMedical /> Symptoms
        </div>
        <div className="card-body">
          <textarea
            className="form-control"
            rows="3"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
        </div>
      </div>

      {/* TESTS */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-header bg-warning text-dark">
          <FaVials /> Suggested Tests
        </div>
        <div className="card-body">
          {tests.map((t, i) => (
            <div className="input-group mb-2" key={i}>
              <input
                list="tests"
                className="form-control"
                placeholder="Select test"
                value={t.name}
                onChange={(e) => updateTest(i, e.target.value)}
              />
              <button className="btn btn-danger" onClick={() => removeTest(i)}>
                <FaTrash />
              </button>
            </div>
          ))}
          <button className="btn btn-outline-warning" onClick={addTest}>
            <FaPlusCircle /> Add Test
          </button>
        </div>
      </div>

      <datalist id="tests">
        {testsList.map((t) => (
          <option key={t.id} value={t.name} />
        ))}
      </datalist>

      {/* MEDICINES */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-header bg-info text-white">
          <FaPills /> Medicines
        </div>
        <div className="card-body">
          {medicines.map((m, i) => (
            <div className="row g-2 align-items-center mb-2" key={i}>
              <div className="col-md-4">
                <input
                  list="meds"
                  className="form-control"
                  placeholder="Medicine"
                  value={m.name}
                  onChange={(e) => updateMedicine(i, "name", e.target.value)}
                />
              </div>
              <div className="col-md-2 text-center">₹{m.price}</div>
              <div className="col-md-2">
                <input
                  type="number"
                  min="1"
                  className="form-control"
                  value={m.qty}
                  onChange={(e) =>
                    updateMedicine(i, "qty", Number(e.target.value))
                  }
                />
              </div>
              <div className="col-md-2 fw-bold text-success">₹{m.total}</div>
              <div className="col-md-2 text-center">
                <button
                  className="btn btn-danger"
                  onClick={() => removeMedicine(i)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}

          <button className="btn btn-outline-info mt-2" onClick={addMedicine}>
            <FaPlusCircle /> Add Medicine
          </button>
        </div>
      </div>

      <datalist id="meds">
        {pharmacyList.map((m) => (
          <option key={m.medicine_id} value={m.name} />
        ))}
      </datalist>

      {/* BILL */}
      <div className="card shadow-lg border-0">
        <div className="card-header bg-success text-white">
          <FaMoneyBillWave /> Billing Summary
        </div>
        <div className="card-body text-center">
          <h4 className="text-success">Net Payable: ₹{netAmount.toFixed(2)}</h4>
          <button
            className="btn btn-success btn-lg w-100 mt-3"
            disabled={loading}
            onClick={handleSubmit}
          >
            {loading ? "Processing..." : "Submit Prescription"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WritePrescription;
