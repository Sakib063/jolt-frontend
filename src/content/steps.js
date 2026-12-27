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
    text: 'A few seconds later the form is filled in. Fix anything that looks wrong. Nothing is saved until you press Save.',
    screen: review,
    alt: 'The Job details form filled in with the title, company, description and responsibilities',
  },
  {
    title: 'Open it when they call',
    text: 'Pay, place, requirements and deadline sit at the top of the page. If the post gave a phone number or email, you can call or write from here too.',
    screen: job,
    alt: 'A saved job page with pay, location, experience, skills, deadline and buttons to call or email',
  },
  {
    title: 'Move it along',
    text: 'Heard back? One tap moves the job to the next round. The bar at the top counts your interviews, pending applications and rejections.',
    screen: list,
    alt: 'The My jobs screen with five applications grouped by interviews and pending',
  },
  {
    title: 'Learn what they asked for',
    text: 'Open a saved job and pick one of its skills. You get two YouTube tutorials to start with, and a link to find more.',
    screen: learn,
    alt: 'The end of a job page showing React tutorials from YouTube under Learn the skills',
  },
];
