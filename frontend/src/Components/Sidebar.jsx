import {
  FaHome,
  FaBookOpen,
  FaTasks,
  FaBriefcase,
  FaChartLine,
  FaCertificate,
  FaBell,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import { getProfile } from "../utils/storage";


function Sidebar({ onLogout }) {
  const profile = getProfile();
  return (
    <div className="sidebar">
      <div className="logo">
        <h2>SmartLMS</h2>
      </div>

      <div className="profile">
        <img
          src={profile.avatar || "https://via.placeholder.com/150"}
          alt="profile"
        />
        <h3>{profile.fullName}</h3>
        <p>{profile.role}</p>
      </div>

      <ul className="menu">
        <li >
          <NavLink to="/dashboard" className="nav-link">
          <FaHome /> Dashboard
          </NavLink>
        </li>
        <li>
           <NavLink to="/courses" className="nav-link">
            <FaBookOpen />
            <span>My Courses</span>
            </NavLink>
       </li>
        <li>
        <NavLink to="/assignments" className="nav-link">
         <FaTasks />
          Assignments
          </NavLink>
          </li> 
            <li>
        <NavLink to="/reports" className="nav-link">
         <FaTasks />
          Reports
          </NavLink>
          
          </li>
         <li>
        <NavLink to="/certificates" className="nav-link">
         <FaCertificate />
          Certificates
          </NavLink>
          
          </li> 

        <li>
          <NavLink to="/jobs" className="nav-link">
          <FaBriefcase /> Job Opportunities
          </NavLink>
        </li>
       
        <li>
          <NavLink to="/settings" className="nav-link">
          <FaCog /> Settings
          </NavLink>
        </li>
         <li>
          <NavLink to="/profile" className="nav-link">
          <FaBell /> Profile
          </NavLink>
        </li>

        <li className="logout" onClick={onLogout}>
          <FaSignOutAlt /> Logout
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;