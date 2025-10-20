import { createBrowserRouter } from "react-router";
import HomeLayout from "../../layouts/HomeLayout";
import Home from "../../pages/Home";
import CategoryNews from "../../pages/CategoryNews";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import AuthLayout from "../../layouts/AuthLayout";
import NewsDetails from "../../pages/NewsDetails";
import PrivateRoute from "../../components/PrivateRoute";
import Loading from "../../pages/Loading";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
        {
            path: "/",
            element: <Home/>
        },
        {
            path: "/category/:id",
            element: <CategoryNews/>,
            loader: ()=> fetch("/news.json"),
            hydrateFallbackElement: <Loading></Loading>
        }
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout/>,
    children: [
        {
            path: "/auth/login",
            element: <Login/>
        },
        {
            path: "/auth/register",
            element: <Register/>
        }
    ]
  },
  {
    path: "/news-details/:id",
    element: <PrivateRoute>
      <NewsDetails></NewsDetails>
      </PrivateRoute>,
    loader: ()=> fetch("/news.json"),
    hydrateFallbackElement: <Loading></Loading>
  }
]);
export default router;
