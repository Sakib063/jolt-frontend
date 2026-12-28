import { useIsPhone } from '../hooks/useMediaQuery.js';

/** Opens JOLT in the browser. Left out on phones, where people should use the Android app. */
const WebAppLink = ({ children, ...props }) =>
  useIsPhone() ? null : (
    <a href="/app/" {...props}>
      {children}
    </a>
  );

export default WebAppLink;
