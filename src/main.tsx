import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./routes/Root";
import { rootLoader } from "./routes/rootLoader";
import ErrorPage from "./ErrorPage";
import Contact, { contactAction, contactLoader } from "./routes/Contact";
import { rootAction } from "./routes/rootAction";
import EditContact, { editAction } from "./routes/EditContact";
import Destroy, { destroyAction } from "./routes/Destroy";
import Index from "./routes/Index";
import Router from "./routes/Router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    loader: rootLoader,
    action: rootAction,
    hydrateFallbackElement: <div>Loading...</div>,

    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <Index />,
          },
          {
            path: "contacts/:contactId",
            element: <Contact />,
            loader: contactLoader,
            action: contactAction,
          }, // page with master|layout page.
          {
            path: "contacts/:contactId/edit",
            element: <EditContact />,
            loader: contactLoader,
            action: editAction,
          },
          {
            path: "contacts/:contactId/destroy",
            element: <Destroy />,
            action: destroyAction,
            errorElement: <div>Oops! There was an error.</div>,
          },
        ],
      },
    ],
  },
  // {
  //   path: "contacts/:contactId",
  //   element: <Contact />,
  // }, // page without master|layout page.
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={Router} />
  </StrictMode>
);
