import { useState } from 'react';

import useMediaQuery from '../hooks/useMediaQuery.js';
import JobDetail from './JobDetail.jsx';
import JobList from './JobList.jsx';
import { STAGES, statusOf } from './jobEnums.js';
import Message from './Message.jsx';

/** The list beside the open job. In a narrow window only one of them is shown. */
const JobsPage = ({ api, store, id }) => {
  const [stage, setStage] = useState(null);
  const isWide = useMediaQuery('(min-width: 900px)');
  const { jobs, error, reload } = store;

  if (!jobs) {
    return error ? (
      <Message title="Your jobs did not load" text={error}>
        <button type="button" className="w-link" onClick={reload}>
          Try again
        </button>
      </Message>
    ) : (
      <Message text="Loading your jobs…" />
    );
  }
  if (!jobs.length) {
    return (
      <Message
        title="No jobs yet"
        text="Paste a job post and its details are filled in for you, or add one by hand."
      >
        <a href="#/add" className="button">
          Paste a job post
        </a>
      </Message>
    );
  }

  const shown = STAGES.filter(({ value }) => !stage || value === stage).flatMap(({ value }) =>
    jobs.filter((job) => statusOf(job).stage === value)
  );
  const open = id ? jobs.find((job) => job._id === id) : isWide ? shown[0] : undefined;

  return (
    <div className="w-split">
      {(isWide || !id) && (
        <JobList jobs={jobs} shown={shown} openId={open?._id} stage={stage} onStage={setStage} />
      )}
      {open && <JobDetail key={open._id} api={api} job={open} store={store} canGoBack={!isWide} />}
      {id && !open && (
        <Message title="Job not found" text="It may have been deleted.">
          <a href="#/">Back to my jobs</a>
        </Message>
      )}
    </div>
  );
};

export default JobsPage;
