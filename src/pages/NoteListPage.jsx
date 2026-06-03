import { useTodos } from "../hooks/useTodo";

import NoteListItem from "../components/NoteListItem";
import { NavLink } from "react-router";

export default function NoteListPage() {
  const { data, isLoading, isError } = useTodos();
  const notes = data?.data?.items;
  console.log(notes);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;

  return (
    <div className="flex flex-col mt-5 items-center justify-center">
      <NavLink className="bg-green-400 w-40 p-3 rounded-lg" to={"/notes/new"}>
        + Create note
      </NavLink>
      <div className="flex flex-wrap gap-3 justify-center mt-5 mb-15">
        {notes.map((d) => (
          <NoteListItem todo={d} key={d.id} />
        ))}
      </div>
    </div>
  );
}
