import React from "react";
import { Link, NavLink } from "react-router";
import "./App.css";

import PageRoutes from "./Routes";
import { ROUTES_LINK } from "./consts";
import axios from "axios";

//BrowserRouter,ROutes,Route,Link,NavLink,Navigate,Outlet,useNavigate,useLocation,useParams... ProtectedRoute

function App() {
  return (
    <>
      <h1 className="text-xl font-bold underline text-red-500">Hello world!</h1>
      <header>
        <button>Retry</button>
        <h2>Beu </h2>

        <nav>
          <NavLink
            to={ROUTES_LINK.HOME}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Home
          </NavLink>
          <NavLink
            to={ROUTES_LINK.ABOUT}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            About
          </NavLink>
          <NavLink
            to={ROUTES_LINK.CONTACT}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Contact
          </NavLink>
          <NavLink
            to={ROUTES_LINK.LOGIN}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Login
          </NavLink>
          <NavLink
            to={ROUTES_LINK.SIGNUP}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Signup
          </NavLink>
          <NavLink
            to={ROUTES_LINK.PROFILE}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Profile
          </NavLink>
        </nav>
      </header>

      <PageRoutes />

      <footer>
        <p>Copyright © 2026</p>
      </footer>
    </>
  );
}

export default App;
