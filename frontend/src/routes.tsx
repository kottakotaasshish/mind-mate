import { createBrowserRouter } from "react-router-dom";
import App from "./App";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";
import Analyze from "./pages/Analyze";
import Profile from "./pages/Profile";

import ProtectedRoute from "./utils/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },

      {
        element: <ProtectedRoute />,
        children: [
          { path: "chat", element: <Chat /> },
          { path: "chat/:id", element: <Chat /> },
          { path: "analyze", element: <Analyze /> },
          { path: "profile", element: <Profile /> },
        ],
      },
    ],
  },
]);
