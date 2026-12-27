import job from '../assets/screens/job.webp';
import learn from '../assets/screens/learn.webp';
import list from '../assets/screens/list.webp';
import paste from '../assets/screens/paste.webp';
import review from '../assets/screens/review.webp';

export const STEPS = [
  {
    title: 'Paste the whole post',
    text: 'Copy it from Facebook, LinkedIn or a message, emojis and hashtags included. If you only heard about the job, fill in the form by hand.',
    screen: paste,
    alt: 'The Add job screen with a full job post pasted in and an Extract details button',
  },
  {
    title: 'Check what it found',
    text: 'App scans the details for you. Fix anything that looks wrong. Nothing is saved until you press Save.',
    screen: review,
    alt: 'The Job details form filled in with the title, company, description and responsibilities',
  },
  {
    title: 'Open it when they call',
    text: 'Pay, place, requirements and deadline sit at the top of the page. If the post gave a phone number or email, you can call or write from here too.',
    screen: job,
    alt: 'A saved job page with pay, location, experience, skills, deadline, and buttons to call or move to the next round',
  },
  {
    title: 'Move it along',
    text: 'Heard back? One tap on the job moves it to the next round. Your list shows the stage of every job, and you can filter it.',
    screen: list,
    alt: 'The My jobs screen listing five applications with the stage of each',
  },
  {
    title: 'Learn what they asked for',
    text: 'Open a saved job and pick one of its skills. You get two YouTube tutorials to start with, and a link to find more.',
    screen: learn,
    alt: 'The end of a job page showing React tutorials from YouTube under Learn the skills',
  },
];
