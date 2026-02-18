import React, { useState } from "react";

const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function JobList({ jobs, candidate }) {
  const [repoUrls, setRepoUrls] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (jobId, value) => {
    setRepoUrls({
      ...repoUrls,
      [jobId]: value
    });
  };

  const handleSubmit = async (jobId) => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/candidate/apply-to-job`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            uuid: candidate.uuid,
            jobId: jobId,
            candidateId: candidate.candidateId,
            repoUrl: repoUrls[jobId]
          })
        }
      );

      const data = await response.json();

      if (data.ok) {
        setMessage("Application sent successfully");
      } else {
        setMessage("Something went wrong");
      }

    } catch (err) {
      setMessage("Error sending application");
    }
  };

  return (
    <div>
      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "6px"
          }}
        >
          <h3>{job.title}</h3>

          <input
            type="text"
            placeholder="GitHub repository URL"
            value={repoUrls[job.id] || ""}
            onChange={(e) => handleChange(job.id, e.target.value)}
            style={{ marginRight: "10px", width: "60%" }}
          />

          <button onClick={() => handleSubmit(job.id)}>
            Submit
          </button>
        </div>
      ))}

      {message && <p>{message}</p>}
    </div>
  );
}

export default JobList;
