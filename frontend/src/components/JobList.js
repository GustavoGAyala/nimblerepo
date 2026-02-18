import React, { useState } from "react";

const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function JobList({ jobs, candidate }) {
  const [repoUrls, setRepoUrls] = useState({});
  const [message, setMessage] = useState("");
  const [loadingJobId, setLoadingJobId] = useState(null);

  const handleChange = (jobId, value) => {
    setRepoUrls((prev) => ({
      ...prev,
      [jobId]: value
    }));
  };

  const handleSubmit = async (jobId) => {
    const repoUrl = repoUrls[jobId];

    if (!repoUrl) {
      setMessage("Please enter your GitHub repository URL.");
      return;
    }

    setLoadingJobId(jobId);
    setMessage("");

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
            applicationId: candidate.applicationId,
            jobId: jobId,
            candidateId: candidate.candidateId,
            repoUrl: repoUrl
          })
        }
      );

      const data = await response.json();

      if (response.ok && data.ok) {
        setMessage("Application sent successfully ✅");
      } else {
        setMessage(data.error || "Something went wrong.");
      }

    } catch (error) {
      setMessage("Network error. Please try again.");
    } finally {
      setLoadingJobId(null);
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

          <button
            onClick={() => handleSubmit(job.id)}
            disabled={loadingJobId === job.id}
          >
            {loadingJobId === job.id ? "Submitting..." : "Submit"}
          </button>
        </div>
      ))}

      {message && <p style={{ marginTop: "15px" }}>{message}</p>}
    </div>
  );
}

export default JobList;
