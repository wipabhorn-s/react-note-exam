import { useParams } from "react-router";
import { useTodo } from "../hooks/useTodo";
import EditFormItem from "../components/EditFormItem";

export default function NoteEditPage() {
  const { noteId } = useParams();
  const { data, isLoading, isError } = useTodo(noteId);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;

  return <EditFormItem note={data} />;
}
