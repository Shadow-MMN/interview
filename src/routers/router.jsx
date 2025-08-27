import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import NotFound from "../components/NotFound";
import Reviews from "../pages/Reviews";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/reviews/:domain",
    element: <Reviews />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
