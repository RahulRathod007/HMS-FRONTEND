// import React, { useEffect, useState } from "react";
// import TestService from "../Pages/TestService";

// const ViewTests = () => {
//   const [tests, setTests] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [testsPerPage] = useState(10); // Show 10 tests per page

//   useEffect(() => {
//     TestService.getAllTests() // ✅ Correct function name
//       .then((res) => {
//         setTests(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching tests:", err);
//       });
//   }, []);

//   // Calculate current tests to display based on pagination
//   const indexOfLastTest = currentPage * testsPerPage;
//   const indexOfFirstTest = indexOfLastTest - testsPerPage;
//   const currentTests = tests.slice(indexOfFirstTest, indexOfLastTest);

//   // Change page
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Calculate total pages
//   const totalPages = Math.ceil(tests.length / testsPerPage);

//   return (
//     <div className="container mt-4">
//       <h3 className="text-center text-primary mb-4">All Tests</h3>
//       <table className="table table-bordered table-striped">
//         <thead className="table-dark">
//           <tr>
//             <th>ID</th>
//             <th>Test Name</th>
//             <th>Fees</th>
//             <th>Description</th>
//             <th>Category</th>
//           </tr>
//         </thead>
//         <tbody>
//           {currentTests.map((test, index) => (
//             <tr key={index}>
//               <td>{test.test_id}</td>
//               <td>{test.test_name}</td>
//               <td>{test.fees}</td>
//               <td>{test.description}</td>
//               <td>{test.category}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Pagination Controls */}
//       <div className="d-flex justify-content-center">
//         <ul className="pagination">
//           {/* Previous Page Button */}
//           <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//             <button
//               className="page-link"
//               onClick={() => paginate(currentPage - 1)}
//               disabled={currentPage === 1}
//             >
//               Previous
//             </button>
//           </li>

//           {/* Page Number Buttons */}
//           {Array.from({ length: totalPages }, (_, index) => index + 1).map(
//             (pageNumber) => (
//               <li
//                 key={pageNumber}
//                 className={`page-item ${currentPage === pageNumber ? "active" : ""}`}
//               >
//                 <button
//                   className="page-link"
//                   onClick={() => paginate(pageNumber)}
//                 >
//                   {pageNumber}
//                 </button>
//               </li>
//             )
//           )}

//           {/* Next Page Button */}
//           <li
//             className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
//           >
//             <button
//               className="page-link"
//               onClick={() => paginate(currentPage + 1)}
//               disabled={currentPage === totalPages}
//             >
//               Next
//             </button>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default ViewTests;

import React, { useEffect, useState } from "react";
import TestService from "../Pages/TestService";
import { FaFlask, FaRupeeSign } from "react-icons/fa";

const ViewTests = () => {
  const [tests, setTests] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const testsPerPage = 8;

  useEffect(() => {
    TestService.getAllTests()
      .then((res) => setTests(res.data))
      .catch((err) => console.error("Error fetching tests:", err));
  }, []);

  const indexOfLastTest = currentPage * testsPerPage;
  const indexOfFirstTest = indexOfLastTest - testsPerPage;
  const currentTests = tests.slice(indexOfFirstTest, indexOfLastTest);

  const totalPages = Math.ceil(tests.length / testsPerPage);

  return (
    <div
      className="min-vh-100 py-4 px-3"
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.06), rgba(108,117,125,0.05))",
      }}
    >
      <div className="container-fluid">
        {/* ===== HEADER ===== */}
        <div className="mb-4">
          <h3 className="fw-bold text-primary mb-1">Diagnostic Tests</h3>
          <small className="text-muted">
            Complete list of available lab tests & charges
          </small>
        </div>

        {/* ===== TEST CARDS ===== */}
        <div className="row g-4">
          {currentTests.length > 0 ? (
            currentTests.map((test) => (
              <div key={test.test_id} className="col-xl-3 col-lg-4 col-md-6">
                <div className="card h-100 border-0 shadow-sm rounded-4">
                  <div className="card-body d-flex flex-column">
                    {/* ICON + NAME */}
                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center text-white"
                        style={{
                          width: "44px",
                          height: "44px",
                          background:
                            "linear-gradient(135deg, #0d6efd, #6610f2)",
                        }}
                      >
                        <FaFlask />
                      </div>
                      <div className="ms-3">
                        <h6 className="fw-bold mb-0">{test.test_name}</h6>
                        <small className="text-muted">ID: {test.test_id}</small>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-muted small flex-grow-1">
                      {test.description || "No description provided."}
                    </p>

                    {/* FOOTER */}
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="badge bg-light text-primary border">
                        {test.category || "General"}
                      </span>

                      <span className="fw-bold text-success">
                        <FaRupeeSign size={12} /> {test.fess}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center text-muted mt-5">
              No tests available
            </div>
          )}
        </div>

        {/* ===== PAGINATION ===== */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-5">
            <nav>
              <ul className="pagination shadow-sm">
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                </li>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <li
                      key={num}
                      className={`page-item ${
                        currentPage === num ? "active" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(num)}
                      >
                        {num}
                      </button>
                    </li>
                  ),
                )}

                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewTests;
