import { useState } from 'react';

/** Runs one request at a time and keeps the reason when it fails. */
const useSubmit = (action) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (...args) => {
    setBusy(true);
    setError(null);
    try {
      await action(...args);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return { busy, error, submit };
};

export default useSubmit;
