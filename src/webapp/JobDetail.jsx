import addedOn from './addedOn.js';
import Facts from './Facts.jsx';
import { JOB_TYPES, nextStatus, statusOf } from './jobEnums.js';
import Links from './Links.jsx';
import StatusPanel from './StatusPanel.jsx';
import TextSection from './TextSection.jsx';
import Tutorials from './Tutorials.jsx';
import { goTo } from './useRoute.js';
import useSubmit from './useSubmit.js';

const factsOf = (job) =>
  [
    { label: 'Pay and benefits', text: job.benefits },
    { label: 'Place', text: job.location },
    { label: 'Type', text: JOB_TYPES.find(({ value }) => value === job.jobType)?.label },
    { label: 'Experience', text: job.experience },
    { label: 'Education', text: job.education },
    { label: 'Apply by', text: job.deadline },
    { label: 'Skills', text: job.skills.join(', ') },
  ].filter(({ text }) => text);

const sectionsOf = (job) =>
  [
    { title: 'My notes', text: job.notes },
    { title: 'About the role', text: job.description },
    { title: 'Responsibilities', text: job.responsibilities, bullets: true },
    { title: 'Other requirements', text: job.qualifications, bullets: true },
    { title: 'How to apply', text: job.howToApply },
  ].filter(({ text }) => text);

/** A saved job, for reading. Leaves out everything the job does not have. */
const JobDetail = ({ api, job, store, canGoBack }) => {
  const { busy, error, submit } = useSubmit((action) => action());
  const setStatus = (status) => submit(() => store.update(job._id, { status }));
  const next = nextStatus(statusOf(job));
  const facts = factsOf(job);

  const remove = () => {
    if (!window.confirm('Delete this job? This cannot be undone.')) return;
    submit(async () => {
      await store.remove(job._id);
      goTo('/');
    });
  };

  return (
    <article className="w-detail">
      {canGoBack && <a href="#/">Back to my jobs</a>}
      <header>
        <div>
          <h1>{job.title}</h1>
          <p className="w-muted">
            {job.company} · {addedOn(job.createdAt)}
          </p>
        </div>
        <div className="w-actions">
          <a href={`#/jobs/${job._id}/edit`}>Edit</a>
          <button type="button" className="w-link w-danger" disabled={busy} onClick={remove}>
            Delete
          </button>
        </div>
      </header>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="w-columns">
        <div className="w-stack">
          <StatusPanel job={job} disabled={busy} onChange={setStatus} />
          {next && (
            <button
              type="button"
              className="button"
              disabled={busy}
              onClick={() => setStatus(next.value)}
            >
              Move to {next.label}
            </button>
          )}
          {facts.length > 0 && <Facts facts={facts} />}
          {sectionsOf(job).map((section) => (
            <TextSection key={section.title} {...section} />
          ))}
        </div>
        <div className="w-stack">
          <Links job={job} />
          {/* Loads again when the skills are edited */}
          {job.skills.length > 0 && (
            <Tutorials key={job.skills.join('\n')} api={api} jobId={job._id} />
          )}
        </div>
      </div>
    </article>
  );
};

export default JobDetail;
