import React from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Profile from "./pages/Profile";
import NotFound from "./components/NotFound";
import { MessageProvider } from "./pages/Landing/MessageProvider";
import { ROUTES_LINK } from "./consts";
import AuthLayout from "./pages/Auth/AuthLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import PrivateRoute from "./components/PrivateRoute";
import PostList from "./pages/Landing/Posts/PostList";
import PostDetails from "./pages/PostDetails";
const PageRoutes = () => {
  return (
    <Routes>
      <Route
        path={ROUTES_LINK.HOME}
        element={
          <MessageProvider>
            <Landing />
          </MessageProvider>
        }
      >
        <Route path={ROUTES_LINK.HOME} element={<PostList />} />
        <Route path={ROUTES_LINK.POST_DETAILS} element={<PostDetails />} />
      </Route>

      <Route path={ROUTES_LINK.ABOUT} element={<About />}>
        <Route
          path="/about/students"
          element={
            <div>
              Students Page
              <Outlet />
            </div>
          }
        >
          <Route
            path="/about/students/top"
            element={<div>Top Students Page</div>}
          />
          <Route
            path="/about/students/best"
            element={<div>139 telebeler</div>}
          />
        </Route>
        <Route path="/about/teachers" element={<div>Teachers Page</div>} />
      </Route>
      <Route path={ROUTES_LINK.CONTACT} element={<Contact />} />

      <Route
        path="/auth"
        element={
          <PrivateRoute>
            <AuthLayout />
          </PrivateRoute>
        }
      >
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>

      <Route
        path="/nece-lazimdi"
        element={<Navigate to={ROUTES_LINK.HOME} />}
      />

      <Route
        path={ROUTES_LINK.PROFILE}
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default PageRoutes;
