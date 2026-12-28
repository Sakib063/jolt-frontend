import { useState } from 'react';

import JobForm from './JobForm.jsx';
import { goTo } from './useRoute.js';
import useSubmit from './useSubmit.js';

// The backend's limit
const MAX_LENGTH = 20_000;

/** Paste a whole post to have its details extracted, or skip to an empty form. */
const AddJob = ({ api, onCreate }) => {
  const [text, setText] = useState('');
  const [draft, setDraft] = useState(null);
  const [skipped, setSkipped] = useState(null);
  const [clipboardError, setClipboardError] = useState(null);
  const { busy, error, submit } = useSubmit(async (check) => {
    const result = await api('/jobs/extract', { method: 'POST', body: { text, check } });
    if (result.isJobPost === false) setSkipped(text);
    else setDraft(result);
  });

  const create = async (values) => {
    const job = await onCreate(values);
    goTo(`/jobs/${job._id}`);
  };

  const paste = async () => {
    try {
      setText((await navigator.clipboard.readText()).slice(0, MAX_LENGTH));
      setClipboardError(null);
    } catch {
      setClipboardError('Could not read the clipboard. Click the box and press Ctrl+V instead.');
    }
  };

  if (draft) {
    const isExtracted = Boolean(draft.title);
    return (
      <JobForm
        title="Job details"
        hint={isExtracted && 'Filled in from the post. Check it before you save.'}
        job={draft}
        isDraft={isExtracted}
        onSave={create}
      >
        <button type="button" className="w-link" onClick={() => setDraft(null)}>
          Back to the post
        </button>
      </JobForm>
    );
  }

  const message = error ?? clipboardError;
  // Goes away once the text is changed
  const isSkipped = !busy && skipped !== null && skipped === text;
  return (
    <form
      className="w-page w-paste"
      onSubmit={(event) => {
        event.preventDefault();
        setClipboardError(null);
        submit(true);
      }}
    >
      <h1>Add job</h1>
      <p>Paste the whole post. You can check and change every detail before saving.</p>
      <div className={busy ? 'w-post is-reading' : 'w-post'}>
        <textarea
          aria-label="Job post"
          placeholder="Job post from Facebook, LinkedIn or anywhere else"
          value={text}
          maxLength={MAX_LENGTH}
          readOnly={busy}
          autoFocus
          onChange={(event) => setText(event.target.value)}
        />
        {!text && (
          <button type="button" className="w-link" onClick={paste}>
            Paste from clipboard
          </button>
        )}
      </div>
      <div className="w-save">
        {message && (
          <p className="form-error" role="alert">
            {message}
          </p>
        )}
        {isSkipped && (
          <p role="alert">
            This doesn&rsquo;t look like a job post, so it wasn&rsquo;t read. Check that you pasted
            the full text.{' '}
            <button type="button" className="w-link" onClick={() => submit(false)}>
              Read it anyway
            </button>
          </p>
        )}
        <button className="button" disabled={busy || !text.trim()}>
          {busy ? 'Reading the post…' : 'Extract details'}
        </button>
        <button type="button" className="w-link" disabled={busy} onClick={() => setDraft({})}>
          Fill in manually
        </button>
      </div>
    </form>
  );
};

export default AddJob;
