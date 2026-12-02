import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import About from "../pages/About/About";
import Books from "../pages/Books/Books";
import BookDetails from "../pages/BookDetails/BookDetails";
import RWlist from "../pages/RWlist/RWlist";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      { index: true, path:'/', loader:()=> fetch('/booksData.json'), Component: Home },
      {path: 'books', Component: Books},
      {path:'about', Component: About},
      {path: '/bookdetails/:id',
        loader:()=> fetch('/booksData.json'),
         Component:BookDetails},
      {path: '/rwList',
        loader:()=> fetch('/booksData.json'),
        Component: RWlist
      }
    ],
  },
]);