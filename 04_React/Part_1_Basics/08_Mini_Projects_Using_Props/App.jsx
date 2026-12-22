import JobCard from "./components/JobCard";
import { jobs } from "./data/jobs";

export default function App() {
  return (
    <main style={{ padding: "2rem", background: "#0f172a", minHeight: "100vh", color: "#f8fafc" }}>
      <h1>Open Developer Roles</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem", marginTop: "1.5rem" }}>
        {/* Always provide a unique `key` prop when rendering lists with .map() */}
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            company={job.company}
            role={job.role}
            location={job.location}
            salary={job.salary}
            tags={job.tags}
          />
        ))}
      </div>
    </main>
  );
}
