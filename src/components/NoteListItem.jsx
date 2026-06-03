import { PencilIcon } from "lucide-react";
import { NotebookPenIcon } from "lucide-react";
import { Trash2 } from "lucide-react";
import { Link } from "react-router";
import { useDeleteTodo } from "../hooks/useTodo";

export default function NoteListItem({ todo }) {
  const deleteTodo = useDeleteTodo();

  function convertDate(date) {
    const event = new Date(date);
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return event.toLocaleDateString("en-En", options);
  }
  return (
    <div className="w-2/5 border border-l-(length: --my-border-width) border-l-6 border-l-green-600 border-gray-200 rounded-lg p-3 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ">
      <div className="flex justify-between">
        <div className="flex text-[#065f46] items-center gap-2">
          <span>
            <NotebookPenIcon size={20} />
          </span>
          <span className="font-extrabold">NOTE</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/notes/${todo.id}/edit`}
            className="border border-gray-400 rounded-lg p-2 hover:bg-gray-100"
          >
            <PencilIcon size={20} />
          </Link>
          <button
            className="border border-gray-400 rounded-lg p-2 hover:bg-red-50 hover:border hover:border-red-400"
            onClick={() => deleteTodo.mutate(todo.id)}
          >
            <Trash2 size={20} className="text-red-500" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="font-bold text-[18px]">{todo.title}</h1>
        <p className="text-[14px] text-gray-700">{todo.content}</p>

        <p className="text-[12px] text-gray-500">
          Updated {convertDate(todo.updatedAt)}
        </p>
      </div>
    </div>
  );
}
