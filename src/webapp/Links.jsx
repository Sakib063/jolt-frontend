import { useState } from 'react';

const CopyButton = ({ text }) => {
  const [label, setLabel] = useState('Copy');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied');
    } catch {
      setLabel('Could not copy');
    }
  };
  return (
    <button type="button" className="w-link" onClick={copy}>
      {label}
    </button>
  );
};

const newTab = { target: '_blank', rel: 'noreferrer' };

/** Ways to reach the employer, and the pages the post pointed to. */
const Links = ({ job }) => {
  const { contactPhone, contactEmail, jobLink, additionalLink } = job;
  if (!contactPhone && !contactEmail && !jobLink && !additionalLink) return null;

  return (
    <ul className="w-card w-links">
      {contactPhone && (
        <li>
          <span>{contactPhone}</span>
          <CopyButton text={contactPhone} />
          <a href={`tel:${contactPhone.replace(/[^0-9+]/g, '')}`}>Call</a>
        </li>
      )}
      {contactEmail && (
        <li>
          <span>{contactEmail}</span>
          <CopyButton text={contactEmail} />
          <a href={`mailto:${contactEmail}`}>Email</a>
        </li>
      )}
      {jobLink && (
        <li>
          <span>Job post</span>
          <a href={jobLink} {...newTab}>
            Open
          </a>
        </li>
      )}
      {additionalLink && (
        <li>
          <span>More information</span>
          <a href={additionalLink} {...newTab}>
            Open
          </a>
        </li>
      )}
    </ul>
  );
};

export default Links;
