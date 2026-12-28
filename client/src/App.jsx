import { NavLink, Route, Routes } from 'react-router-dom';
import Users from './modules/users/index.jsx';
import Dashboards from './modules/dashboards/index.jsx';
import Search from './modules/search/index.jsx';
import Claims from './modules/claims/index.jsx';
import FoundItems from './modules/found-items/index.jsx';
import LostItems from './modules/lost-items/index.jsx';

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/users">Users and Login</NavLink>
        <NavLink to="/dashboards">Dashboards and Reports</NavLink>
        <NavLink to="/search">Search and Matching</NavLink>
        <NavLink to="/claims">Claims</NavLink>
        <NavLink to="/found-items">Found Items</NavLink>
        <NavLink to="/lost-items">Lost Items</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<h1>Lost and Found</h1>} />
          <Route path="/users/*" element={<Users />} />
          <Route path="/dashboards/*" element={<Dashboards />} />
          <Route path="/search/*" element={<Search />} />
          <Route path="/claims/*" element={<Claims />} />
          <Route path="/found-items/*" element={<FoundItems />} />
          <Route path="/lost-items/*" element={<LostItems />} />
        </Routes>
      </main>
    </>
  );
}
