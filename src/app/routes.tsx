import { createBrowserRouter } from "react-router";
import App from "./App";
import { Sidebar } from "./components/Sidebar";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
]);
