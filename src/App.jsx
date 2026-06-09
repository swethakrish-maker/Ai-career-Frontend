import { useState } from "react";
import "./career.css";

export default function App() {
  const [skills, setSkills] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!skills) return;

    setLoading(true);
    setResults([]);

    try {
      const res = await fetch("http://127.0.0.1:8000/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ skills }),
      });

      const data = await res.json();
      setResults(data.recommendations || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="page">
      <div className="container">

        <h1>AI Career Intelligence System</h1>
        <p>Discover jobs that match your engineering skills</p>

        <div className="inputBox">
          <input
            type="text"
            placeholder="e.g. React, Python, AWS"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />

          <button onClick={getRecommendations}>
            {loading ? "Analyzing..." : "Find Careers"}
          </button>
        </div>

        {loading && (
          <div className="loader">
            <div className="spinner"></div>
            <p>Matching your profile with job clusters...</p>
          </div>
        )}

        <div className="cards">
          {results.map((job, i) => (
            <div key={i} className="card">

              <div className="cardTop">
                <h3>{job.title}</h3>
              </div>

              <p className="domain">{job.domain}</p>

              <div className="scoreBar">
                <div
                  className="fill"
                  style={{ width: `${job.score * 100}%` }}
                />
              </div>

              <p className="scoreText">
                Match Score: {(job.score * 200).toFixed(1)}%
              </p>
             
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}