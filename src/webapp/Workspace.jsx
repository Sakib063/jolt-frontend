import Logo from '../components/Logo.jsx';
import AddJob from './AddJob.jsx';
import EditJob from './EditJob.jsx';
import JobsPage from './JobsPage.jsx';
import Profile from './Profile.jsx';
import useJobs from './useJobs.js';
import useRoute from './useRoute.js';

const Workspace = ({ api, onLogOut }) => {
  const store = useJobs(api);
  const [page, id, action] = useRoute();
  const current = (name) => (page === name ? 'page' : undefined);

  const content = () => {
    if (page === 'add') return <AddJob api={api} onCreate={store.create} />;
    if (page === 'profile') return <Profile api={api} isEditing={id === 'edit'} onLogOut={onLogOut} />;
    if (page === 'jobs' && action === 'edit') return <EditJob key={id} id={id} store={store} />;
    return <JobsPage api={api} store={store} id={page === 'jobs' ? id : undefined} />;
  };

  return (
    <>
      <header className="w-bar">
        <a href="/" aria-label="JOLT home page">
          <Logo />
        </a>
        <nav aria-label="Pages">
          <a href="#/" aria-current={current('jobs') ?? current('')}>
            My jobs
          </a>
          <a href="#/profile" aria-current={current('profile')}>
            Profile
          </a>
          <a href="#/add" className="button">
            Paste a job post
          </a>
        </nav>
      </header>
      <main>{content()}</main>
    </>
  );
};

export default Workspace;
