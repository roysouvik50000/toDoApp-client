import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector, useDispatch } from "react-redux";
import { modalHandelar } from "../store/modalSlice";
import { addTodo, fetchTodos , updateTodo} from "../store/toDoSlice";

const EditToDoTask = ({isEdit , setIsEdit , editedTask}) => {
  const [loading, setLoading] = useState(false);
  const notify = () => toast("Task edeted . ");
  const userDetails = useSelector((state) => state.auth.userDetails);
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  useEffect(()=>{
    setTask(editedTask.todo)
  },[editedTask])

  const submitToDo = () => {
    const todoData = {...editedTask,
      todo: task
    };
    const token = userDetails.token;
    if (todoData) {
      dispatch(updateTodo(todoData));
      setIsEdit(false);
    }
    setTask("");
  };

  if (!isEdit) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6 relative">
        <h2 className="text-xl font-semibold mb-4">Edit To-Do</h2>
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-5xl"
          onClick={() => setIsEdit(false)}
        >
          &times;
        </button>
        <form
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <div>
            <label>New Task :-</label>
            <input
              className="border-2 border-black/30 rounded-2xl p-1 mx-1.5 my-1"
              placeholder="Add a new task"
              value={task || ""}
              onChange={(e) => setTask(e.target.value)}
            />
          </div>
          <button
            variant="primary"
            className="cursor-pointer px-1.5 py-1 rounded-3xl bg-blue-950 text-white font-bold hover:bg-blue-600 hover:text-white my-7 float-right w-16"
            type="button"
            onClick={() => `
              ${submitToDo()}
              ${setLoading(true)}
              ${setTimeout(() => setLoading(false), 1000)}
              ${notify()}
              `}
          >
            <div className="mt-0.5">
              {loading ? (
                <ClipLoader color="#ffffff" loading={loading} size={20} />
              ) : (
                <div>Change</div>
              )}
            </div>
          </button>
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};


export default EditToDoTask;