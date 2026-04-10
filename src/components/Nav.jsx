import { NavLink } from 'react-router-dom';

const Nav = () => {
  const links = [
    { to: "/usestate", label: "useState" },
    { to: "/useeffect", label: "useEffect" },
    { to: "/usecontext", label: "useContext" },
    { to: "/useref", label: "useRef" },
    { to: "/usereducer", label: "useReducer" },
    { to: "/usecallback", label: "useCallback" },
    { to: "/usememo", label: "useMemo" },
  ];

  return (
    <nav className="main-nav">
      <ul>
        <li><NavLink to="/">Inicio</NavLink></li>
        {links.map(link => (
          <li key={link.to}>
            <NavLink 
              to={link.to} 
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;