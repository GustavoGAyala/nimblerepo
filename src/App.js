import React, { useEffect, useState } from "react";
import JobList from "./components/JobList";

const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function App() {
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const email = "gustavoayala25@gmail.com";

  useEffect(() => {
    const loadData = async () => {
      try {
        const candidateRes = await fetch(
          `${BASE_URL}/api/candidate/get-by-email?email=${email}`
        );

        const candidateData = await candidateRes.json();
        setCandidate(candidateData);

        const jobsRes = await fetch(
          `${BASE_URL}/api/jobs/get-list`
        );

        const jobsData = await jobsRes.json();
        setJobs(jobsData);

      } catch (err) {
        setError("Error loading data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Available Positions</h1>
      <JobList jobs={jobs} candidate={candidate} />
    </div>
  );
}

export default App;
