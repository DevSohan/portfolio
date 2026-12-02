import type { WorkEntry } from "../data/types";

type WorkItemProps = { job: WorkEntry };

export function WorkItem({ job }: WorkItemProps) {
  return (
    <article className="work-row">
      <div className="work-date">{job.date}</div>
      <div>
        <h3>{job.name}</h3>
        <div className="work-role">{job.role}</div>
        <p>{job.description}</p>
        <div className="tags">
          {job.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="work-detail">{job.detail}</div>
    </article>
  );
}
