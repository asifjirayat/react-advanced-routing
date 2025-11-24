import EventDetail from "./pages/EventDetail";
import Events from "./pages/Events";
import Home from "./pages/Home";

import { RouterProvider, createBrowserRouter } from "react-router-dom";
import NewEventPage from "./pages/NewEventPage";
import EditEvent from "./pages/EditEvent";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/events", element: <Events /> },
  { path: "/events/:eventId", element: <EventDetail /> },
  { path: "/events/new", element: <NewEventPage /> },
  { path: "/events/:eventId/edit", element: <EditEvent /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
