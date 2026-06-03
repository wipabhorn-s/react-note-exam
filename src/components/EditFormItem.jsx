import { useNavigate, useParams } from "react-router";
import { useUpdateTodo } from "../hooks/useTodo";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { SaveIcon } from "lucide-react";

export default function EditFormItem({ note }) {
  const [title, setTitle] = useState(note?.data?.title);
  const [content, setContent] = useState(note?.data?.content);

  const { noteId } = useParams();

  const navigate = useNavigate();
  const updateTodo = useUpdateTodo();

  const isChange =
    note?.data?.title !== title ||
    (note?.data?.content !== content &&
      title.trim() !== "" &&
      content.trim() !== "");

  return (
    <div className="flex flex-col w-full m-5">
      <h1>Edit Note</h1>
      <p>Update fields for this note.</p>

      <div className="border border-gray-300 p-5 flex flex-col gap-5 rounded-lg">
        <h2>Note content</h2>
        <p>Use a clear title and add the detail you want to keep.</p>
        <label>title (หัวข้อ)*</label>
        <input
          type="text"
          className="border outline-none px-3 py-2 rounded-lg"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>content (เนื้อหา)*</label>
        <textarea
          placeholder="Discussed the new API design with the team."
          className="border rounded-lg w-full h-auto px-3 py-2"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <div className="flex justify-between items-center">
          <button
            className="border p-2 rounded-lg"
            onClick={() =>
              navigate("/notes/cf23c026-f063-458b-bed3-92ee708c992e")
            }
          >
            <ArrowLeft /> Back
          </button>
          <button
            className="bg-green-200 p-2 rounded-lg"
            disabled={!isChange}
            onClick={() =>
              updateTodo.mutate(
                {
                  noteId: noteId,
                  title: title,
                  content: content,
                },
                {
                  onSuccess: () =>
                    navigate("/notes/cf23c026-f063-458b-bed3-92ee708c992e"),
                },
              )
            }
          >
            <SaveIcon />
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
