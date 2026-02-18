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
    <div className="container">
      <h1 className="title">Available Positions</h1>

      {jobs.map((job) => (
        <div key={job.id} className="card">
          <h3 className="job-title">{job.title}</h3>

          <div className="row">
            <input
              type="text"
              placeholder="https://github.com/your-user/your-repo"
              value={repoUrls[job.id] || ""}
              onChange={(e) => handleChange(job.id, e.target.value)}
              className="repo-input"
            />

            <button
              onClick={() => handleSubmit(job.id)}
              disabled={loadingJobId === job.id}
              className="submit-button"
            >
              {loadingJobId === job.id ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      ))}

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default JobList;
