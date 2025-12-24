
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Abc from "./Abc";
import { RecipesList } from "./components/recipesList/RecipesList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/abc",
    element: <Abc/>,
  },
  {
    path: "/recipe/:id",
    element: <RecipesList/>
  }
]);

const MyRoutes = () => {
  return <RouterProvider router={router} />;
};

export default MyRoutes;
