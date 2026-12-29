import job from '../assets/screens/job.webp';
import learn from '../assets/screens/learn.webp';
import list from '../assets/screens/list.webp';
import paste from '../assets/screens/paste.webp';
import review from '../assets/screens/review.webp';
import siteJob from '../assets/screens/site/job.webp';
import siteLearn from '../assets/screens/site/learn.webp';
import siteMove from '../assets/screens/site/move.webp';
import sitePaste from '../assets/screens/site/paste.webp';
import siteReview from '../assets/screens/site/review.webp';

const APP_STEPS = [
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
    text: 'Pay, place, requirements and deadline sit at the top. Contact the recruiters via phone number or email, from the App!',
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
    text: 'Open a saved job and pick one of its skills. Start learning with YouTube tutorials!',
    screen: learn,
    alt: 'The end of a job page showing React tutorials from YouTube under Learn the skills',
  },
];

const SITE_STEPS = [
  {
    title: 'Paste the whole post',
    text: 'Copy it from the tab next door and paste it here, emojis and hashtags included. If you only heard about the job, fill in the form by hand.',
    screen: sitePaste,
    alt: 'The Add job page with a full job post pasted in and an Extract details button',
  },
  {
    title: 'Check what it found',
    text: 'Every detail lands in its own box, side by side on one page. Fix anything that looks wrong. Nothing is saved until you press Save.',
    screen: siteReview,
    alt: 'The Job details form with the role on the left, and location and benefits on the right',
  },
  {
    title: 'See every job at once',
    text: 'Your list stays on the left while the job you open fills the right, with pay, place, requirements and deadline at the top.',
    screen: siteJob,
    alt: 'Five jobs listed beside an open job that shows its pay, place, experience and deadline',
  },
  {
    title: 'Move it along',
    text: 'Heard back? One click moves the job to the next round, and your list updates with it. The app on your phone shows the same jobs.',
    screen: siteMove,
    alt: 'The same job moved to round 1 of 4, now at the top of the list',
  },
  {
    title: 'Learn what they asked for',
    text: 'Pick one of the skills on a saved job. Start learning with YouTube tutorials!',
    screen: siteLearn,
    alt: 'React tutorials from YouTube under Learn the skills, beside the job list',
  },
];

/** The first one is shown by default. Sizes are those of the pictures. */
export const VIEWS = [
  {
    id: 'site',
    label: 'Online',
    steps: SITE_STEPS,
    width: 1600,
    height: 1077,
    address: 'joltapp.netlify.app/app',
  },
  { id: 'app', label: 'App', steps: APP_STEPS, width: 750, height: 1624 },
];
