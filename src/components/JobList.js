import React, { useState } from "react";

const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function JobList({ jobs, candidate }) {
  const [repoUrls, setRepoUrls] = useState({});

  const handleChange = (jobId, value) => {
    setRepoUrls({
      ...repoUrls,
      [jobId]: value
    });
  };

  const handleSubmit = (jobId) => {
    fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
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
    })
      .then(res => res.json())
      .then(data => {
        console.log("Respuesta:", data);
        alert("Aplicación enviada");
      });
  };

  return (
    <div>
      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px"
          }}
        >
          <h3>{job.title}</h3>

          <input
            type="text"
            placeholder="GitHub Repo URL"
            value={repoUrls[job.id] || ""}
            onChange={(e) => handleChange(job.id, e.target.value)}
          />

          <button onClick={() => handleSubmit(job.id)}>
            Submit
          </button>
        </div>
      ))}
    </div>
  );
}

export default JobList;
