import { REQUIRED } from './Field.jsx';

const link = {
  type: 'url',
  pattern: 'https?://.+',
  title: 'Enter a full link starting with https://',
};

export const ROLE = [
  { name: 'title', label: 'Job title', ...REQUIRED },
  { name: 'company', label: 'Company', ...REQUIRED },
  { name: 'description', label: 'Description', multiline: true, required: true },
  { name: 'responsibilities', label: 'Responsibilities', multiline: true },
];

export const REQUIREMENTS = [
  { name: 'education', label: 'Education', multiline: true },
  { name: 'experience', label: 'Experience', multiline: true },
  { name: 'qualifications', label: 'Other qualifications', multiline: true },
];

export const PLACE = [
  { name: 'location', label: 'Location' },
  { name: 'benefits', label: 'Facilities & benefits', multiline: true },
];

export const APPLYING = [
  { name: 'deadline', label: 'Deadline' },
  { name: 'howToApply', label: 'How to apply', multiline: true },
  { name: 'contactEmail', label: 'Contact email', type: 'email' },
  { name: 'contactPhone', label: 'Contact phone', type: 'tel' },
  { name: 'jobLink', label: 'Job link', ...link },
  { name: 'additionalLink', label: 'Additional link', ...link },
];

export const PROGRESS = [{ name: 'notes', label: 'My notes', multiline: true }];

/** Optional fields that start empty are hidden until asked for, except these. */
export const ALWAYS_SHOWN = ['jobLink', 'notes'];

export const ALL_FIELDS = [...ROLE, ...REQUIREMENTS, ...PLACE, ...APPLYING, ...PROGRESS];
