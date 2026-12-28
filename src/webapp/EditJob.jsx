import { useState } from 'react';

import JobForm from './JobForm.jsx';
import Message from './Message.jsx';
import { goTo } from './useRoute.js';

const isSame = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);

const Form = ({ job, onUpdate }) => {
  // Compared with the job as it was opened, even if the list has loaded again since
  const [opened] = useState(job);

  // Sends only what was edited here, so changes made on the phone meanwhile are kept
  const save = async (values) => {
    const edits = Object.entries(values).filter(([key, value]) => !isSame(value, opened[key]));
    if (edits.length) await onUpdate(job._id, Object.fromEntries(edits));
    goTo(`/jobs/${job._id}`);
  };

  return (
    <JobForm title="Edit job" job={opened} onSave={save}>
      <a href={`#/jobs/${job._id}`}>Cancel</a>
    </JobForm>
  );
};

const EditJob = ({ id, store }) => {
  const job = store.jobs?.find((item) => item._id === id);
  if (job) return <Form job={job} onUpdate={store.update} />;
  if (!store.jobs && !store.error) return <Message text="Loading…" />;
  return (
    <Message title="Job not found" text={store.error ?? 'It may have been deleted.'}>
      <a href="#/">Back to my jobs</a>
    </Message>
  );
};

export default EditJob;
