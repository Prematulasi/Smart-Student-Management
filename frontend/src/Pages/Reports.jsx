import { useEffect, useState } from "react";
import axios from "axios";


function Reports() {

  const [reports, setReports] =
    useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports =
    async () => {

      try {

        const res =
          await axios.get(
            "https://smart-student-management-1-ezp9.onrender.com/api/results/all"
          );

        setReports(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="reports-page">

      <h1>
        Assessment Reports
      </h1>
       <br />
      <div className="reports-table-container">

        <table className="reports-table">

          <thead>

            <tr>
              <th>S.No</th>
              <th>Assessment Name</th>
              <th>Score</th>
              <th>Total Questions</th>
              <th>Percentage</th>
              <th>Date</th>
            </tr>

          </thead>

          <tbody>

            {reports.length > 0 ? (

              reports.map(
                (report, index) => (

                  <tr key={report._id}>

                    <td>
                      {index + 1}
                    </td>

                    <td>
                      {report.assessmentTitle}
                    </td>

                    <td>
                      {report.score}
                    </td>

                    <td>
                      {report.totalQuestions}
                    </td>

                    <td>
                      {report.percentage}%
                    </td>

                    <td>
                      {new Date(
                        report.submittedAt
                      ).toLocaleDateString()}
                    </td>

                  </tr>

                )
              )

            ) : (

              <tr>

                <td
                  colSpan="6"
                  className="no-data"
                >
                  No Reports Available
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Reports;