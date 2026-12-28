import { useIsPhone } from '../hooks/useMediaQuery.js';
import Login from './Login.jsx';
import PhoneNotice from './PhoneNotice.jsx';
import useSession from './useSession.js';
import Workspace from './Workspace.jsx';

const App = () => {
  const isPhone = useIsPhone();
  const session = useSession();

  if (isPhone) return <PhoneNotice />;
  if (!session.token) return <Login onSubmit={session.logIn} notice={session.notice} />;
  // A new login starts with nothing left over from the last one
  return <Workspace key={session.token} api={session.api} onLogOut={session.logOut} />;
};

export default App;
