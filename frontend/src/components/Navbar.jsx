import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Search,
  Heart,
  Bell,
  Menu,
  ChevronDown,
  LogOut,
  Building2,
  PlusCircle,
  CheckCheck,
} from "lucide-react";
import "../css/Navbar.css";
import { getToken, clearToken } from "../utils/auth";
import { useNotifications } from "../context/NotificationContext";

// Small relative-time formatter ("2m ago", "3h ago", "5d ago") — kept
// local since it's only used in this one dropdown.
function timeAgo(dateString) {
  const seconds = Math.floor((Date.now() - new Date(dateString)) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function Navbar() {
  const navigate = useNavigate();

  // Subscribing to location (without using its value) forces this
  // component to re-render on every route change — e.g. right after
  // Login redirects to "/" — so the token check below picks up a
  // freshly-stored token. Without this, React has no reason to re-run
  // Navbar after navigation, since it renders outside <Routes> and
  // isn't otherwise tied to the router.
  useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const notificationRef = useRef(null);

  const token = getToken();

  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotifications();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 70);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Closes the notification dropdown when clicking anywhere outside it.
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    clearToken();
    navigate("/login");
    window.location.reload();
  };

  const handleNotificationClick = async (notification) => {
    if (!notification.read) {
      try {
        await markAsRead(notification._id);
      } catch (err) {
        console.error(err);
      }
    }

    setNotificationsOpen(false);

    if (notification.property) {
      navigate(`/property/${notification.property._id}`);
    }
  };

  const handleMarkAllAsRead = async (e) => {
    e.stopPropagation();

    try {
      await markAllAsRead();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header
      className={
        scrolled
          ? "navbar navbar-scrolled"
          : "navbar"
      }
    >
      <div className="navbar-container">

        {/* ================= LOGO ================= */}

        <Link
          to="/"
          className="logo"
        >
          <div className="logo-house">
            <Home size={24} strokeWidth={2.2} />
          </div>

          <div className="logo-text">
            Prime<span>Estate</span>
          </div>
        </Link>

        {/* ================= DESKTOP MENU ================= */}

        <nav
          className={
            menuOpen
              ? "nav active"
              : "nav"
          }
        >
          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/properties">
            Properties
          </NavLink>

          <NavLink to="/add-property">
            Sell Property
          </NavLink>

          <NavLink to="/my-properties">
            My Properties
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </nav>
                {/* ================= RIGHT SIDE ================= */}

        <div className="navbar-right">

          <button
            className="icon-btn"
            title="Search"
            onClick={() => navigate("/properties")}
          >
            <Search size={19} strokeWidth={2} />
          </button>

          <Link
            to="/favorites"
            className="icon-btn"
            title="Favorites"
          >
            <Heart size={19} strokeWidth={2} />
          </Link>

          {token && (

            <div className="notification-wrapper" ref={notificationRef}>

              <button
                className="icon-btn notification-btn"
                title="Notifications"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={19} strokeWidth={2} />
                {unreadCount > 0 && (
                  <span className="notification-count">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (

                <div className="notification-dropdown">

                  <div className="notification-dropdown-header">
                    <span>Notifications</span>

                    {unreadCount > 0 && (
                      <button
                        className="notification-mark-all"
                        onClick={handleMarkAllAsRead}
                      >
                        <CheckCheck size={14} strokeWidth={2.2} />
                        Mark all as read
                      </button>
                    )}
                  </div>

                  <div className="notification-list">

                    {notifications.length === 0 ? (

                      <div className="notification-empty">
                        You're all caught up.
                      </div>

                    ) : (

                      notifications.map((notification) => (

                        <button
                          key={notification._id}
                          className={
                            notification.read
                              ? "notification-item"
                              : "notification-item unread"
                          }
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <span className="notification-message">
                            {notification.message}
                          </span>

                          <span className="notification-time">
                            {timeAgo(notification.createdAt)}
                          </span>
                        </button>

                      ))

                    )}

                  </div>

                </div>

              )}

            </div>

          )}

          {token ? (

            <div className="profile-wrapper">

              <button
                className="profile-btn"
                onClick={() =>
                  setProfileOpen(!profileOpen)
                }
              >
                <div className="profile-avatar">
                  D
                </div>

                <span>
                  My Account
                </span>

                <ChevronDown size={16} strokeWidth={2.2} />
              </button>

              {profileOpen && (

                <div className="profile-dropdown">

                  <Link
                    to="/my-properties"
                    onClick={() =>
                      setProfileOpen(false)
                    }
                  >
                    <Building2 size={16} strokeWidth={2} />
                    My Properties
                  </Link>

                  <Link
                    to="/add-property"
                    onClick={() =>
                      setProfileOpen(false)
                    }
                  >
                    <PlusCircle size={16} strokeWidth={2} />
                    Add Property
                  </Link>

                  <Link
                    to="/favorites"
                    onClick={() =>
                      setProfileOpen(false)
                    }
                  >
                    <Heart size={16} strokeWidth={2} />
                    Favorites
                  </Link>

                  <button
                    onClick={logout}
                  >
                    <LogOut size={16} strokeWidth={2} />
                    Logout
                  </button>

                </div>

              )}

            </div>

          ) : (

            <>

              <Link
                to="/login"
                className="login-btn"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="register-btn"
              >
                Register
              </Link>

            </>

          )}

          <button
            className="hamburger"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            <Menu size={26} strokeWidth={2.2} />
          </button>

        </div>
                {/* ================= MOBILE MENU ================= */}

        {menuOpen && (
          <div className="mobile-menu">

            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/properties"
              onClick={() => setMenuOpen(false)}
            >
              Properties
            </NavLink>

            <NavLink
              to="/add-property"
              onClick={() => setMenuOpen(false)}
            >
              Sell Property
            </NavLink>

            <NavLink
              to="/my-properties"
              onClick={() => setMenuOpen(false)}
            >
              My Properties
            </NavLink>

            <NavLink
              to="/favorites"
              onClick={() => setMenuOpen(false)}
            >
              Favorites
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>

            {!token ? (
              <>
                <Link
                  to="/login"
                  className="mobile-login"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="mobile-register"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                className="mobile-logout"
                onClick={logout}
              >
                Logout
              </button>
            )}

          </div>
        )}

      </div>

    </header>

  );
}

export default Navbar;