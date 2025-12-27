import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav>
      <NavLink to="/">Home</NavLink> |{' '}
      <NavLink to="/blog">Blog</NavLink> |{' '}

      {!isAuthenticated ? (
        <NavLink to="/login">Log In</NavLink>
      ) : (
        <>
          <NavLink to="/admin">Admin</NavLink> |{' '}
          <button onClick={logout}>Log Out</button>
        </>
      )}
    </nav>
  );
};

export default Navbar;
