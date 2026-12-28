import { useCallback, useEffect, useState } from 'react';

/** The user's jobs. Loads them again when they come back to the page, to pick up changes made on their phone. */
const useJobs = (api) => {
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState(null);

  const reload = useCallback(
    () =>
      api('/jobs').then(
        (list) => {
          setJobs(list);
          setError(null);
        },
        (err) => setError(err.message)
      ),
    [api]
  );

  useEffect(() => {
    reload();
    window.addEventListener('focus', reload);
    return () => window.removeEventListener('focus', reload);
  }, [reload]);

  const create = async (body) => {
    const job = await api('/jobs', { method: 'POST', body });
    setJobs((list) => [job, ...(list ?? [])]);
    return job;
  };

  const update = async (id, body) => {
    const job = await api(`/jobs/${id}`, { method: 'PATCH', body });
    setJobs((list) => list.map((item) => (item._id === id ? job : item)));
    return job;
  };

  const remove = async (id) => {
    await api(`/jobs/${id}`, { method: 'DELETE' });
    setJobs((list) => list.filter((item) => item._id !== id));
  };

  return { jobs, error, reload, create, update, remove };
};

export default useJobs;
