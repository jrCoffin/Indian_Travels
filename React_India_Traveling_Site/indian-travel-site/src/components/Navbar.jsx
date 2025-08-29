import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  // Function to determine the navbar background color based on the active route
  const getNavbarColor = () => {
    switch (location.pathname) {
      case "/contact":
        return "linear-gradient(90deg, #28a745 0%, rgb(191, 244, 249) 100%)"; // Green for Contact Us
      case "/about":
        return "linear-gradient(90deg, #6c757d 0%, rgb(191, 244, 249) 100%)"; // Grey for About
      case "/":
        return "linear-gradient(90deg, #007bff 0%, rgb(191, 244, 249) 100%)"; // Blue for Home
      default:
        return "linear-gradient(90deg, #2BC0E4 0%, rgb(191, 244, 249) 100%)"; // Default Gradient
    }
  };

  return (
    <>
      <style>
        {`
          .nav-link {
            text-decoration: none;
            color: #ffffff;
            font-weight: 500;
            position: relative;
            transition: color 0.3s ease;
          }

          .nav-link::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -4px;
            width: 0;
            height: 2px;
            background-color: #ffffff;
            transition: width 0.3s ease;
          }

          .nav-link:hover {
            color: #e0f7ff;
          }

          .nav-link:hover::after {
            width: 100%;
          }

          .nav-list {
            display: flex;
            gap: 1.5rem;
            list-style: none;
            margin: 0;
            padding: 0;
          }
        `}
      </style>

      <nav
        style={{
          position: "relative",
          top: 0,
          width: "100%",
          background: getNavbarColor(),
          padding: "2em",
          borderBottom: "1px solid #ccc",
          boxShadow: "0 2px 5px rgba(0, 0, 0, 0.05)",
        }}
      >
        <ul className="nav-list">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/contact" className="nav-link">Contact Us</Link></li>
          <li><Link to="/about" className="nav-link">About</Link></li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
