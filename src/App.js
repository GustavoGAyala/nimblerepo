import React, { useEffect, useState } from "react";
import JobList from "./components/JobList";

const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function App() {
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);

  const email = "gustavoayala25@gmail.com";

  useEffect(() => {
    fetch(`${BASE_URL}/api/candidate/get-by-email?email=${email}`)
      .then(res => res.json())
      .then(data => {
        setCandidate(data);
      });

    fetch(`${BASE_URL}/api/jobs/get-list`)
      .then(res => res.json())
      .then(data => {
        setJobs(data);
      });

  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Available Positions</h1>
      <JobList jobs={jobs} candidate={candidate} />
    </div>
  );
}

export default App;

