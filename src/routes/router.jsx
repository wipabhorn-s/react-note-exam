import { createBrowserRouter } from "react-router";
import NoteListPage from "../pages/NoteListPage";
import NoteCreatePage from "../pages/NoteCreatePage";
import NoteEditPage from "../pages/NoteEditPage";
import MainPage from "../pages/MainPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/notes/:userId",
    element: <NoteListPage />,
  },
  {
    path: "/notes/new",
    element: <NoteCreatePage />,
  },
  {
    path: "/notes/:noteId/edit",
    element: <NoteEditPage />,
  },
]);
