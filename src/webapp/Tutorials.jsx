import { useCallback, useEffect, useState } from 'react';

import Chips from './Chips.jsx';

const newTab = { target: '_blank', rel: 'noreferrer' };

const Suggestions = ({ tutorials }) => {
  const [index, setIndex] = useState(0);
  const { skill, videos, searchUrl } = tutorials[index];

  return (
    <>
      <Chips
        label="Skill"
        options={tutorials.map((item, value) => ({ value, label: item.skill }))}
        selected={index}
        onChange={(value) => setIndex(value ?? index)}
      />
      {videos.map((video) => (
        <a key={video.url} className="w-video" href={video.url} {...newTab}>
          <img src={video.thumbnail} alt="" width="136" height="77" loading="lazy" />
          <span>
            <b>{video.title}</b>
            <small>{video.channel}</small>
          </span>
        </a>
      ))}
      <a href={searchUrl} {...newTab}>
        {videos.length ? 'More on YouTube' : `Find ${skill} tutorials on YouTube`}
      </a>
      {/* Required by YouTube's API rules */}
      <a className="w-muted" href="https://www.youtube.com/t/terms" {...newTab}>
        Videos from YouTube · Terms of Service
      </a>
    </>
  );
};

/** Suggests YouTube videos for one skill of a saved job at a time. */
const Tutorials = ({ api, jobId }) => {
  const [tutorials, setTutorials] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(
    () => api(`/jobs/${jobId}/tutorials`).then(setTutorials, () => setFailed(true)),
    [api, jobId]
  );
  useEffect(() => {
    load();
  }, [load]);

  const retry = () => {
    setFailed(false);
    load();
  };

  const content = () => {
    if (failed) {
      return (
        <button type="button" className="w-link" onClick={retry}>
          Could not load videos. Try again
        </button>
      );
    }
    if (!tutorials) return <p className="w-muted">Finding videos…</p>;
    if (!tutorials.length) return <p>No videos for these skills</p>;
    return <Suggestions tutorials={tutorials} />;
  };

  return (
    <div className="w-card">
      <h2>Learn the skills</h2>
      {content()}
    </div>
  );
};

export default Tutorials;
