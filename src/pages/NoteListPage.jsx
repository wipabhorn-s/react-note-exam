import { useTodos } from "../hooks/useTodo";

import NoteListItem from "../components/NoteListItem";
import { NavLink } from "react-router";
import { useState } from "react";

export default function NoteListPage() {
  const { data, isLoading, isError } = useTodos();
  const [searchText, setSearchText] = useState("");
  const notes = data?.data?.items;

  console.log(notes);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;

  const searchedTodos = notes.filter(
    (d) =>
      d.title?.toLowerCase().includes(searchText?.toLowerCase()) ||
      d.content?.toLowerCase().includes(searchText?.toLowerCase()),
  );

  return (
    <div className="flex flex-col mt-5 items-center justify-center">
      <NavLink className="bg-green-400 w-40 p-3 rounded-lg" to={"/notes/new"}>
        + Create note
      </NavLink>
      <input
        type="text"
        className="border-gray-300 shadow-md w-3/4 p-3 outline-none"
        placeholder="Search note..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <div className="flex flex-wrap gap-3 justify-center mt-5 mb-15">
        {searchedTodos.map((d) => (
          <NoteListItem todo={d} key={d.id} />
        ))}
      </div>
    </div>
  );
}
