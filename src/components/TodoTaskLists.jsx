import { useDispatch, useSelector } from "react-redux";
import chackBox from "../assets/checkbox.svg";
import pencil from "../assets/pencil.svg";
import box from "../assets/square-small.svg";
import deleteIcon from "../assets/trash.svg";

import { useEffect, useState } from "react";
import { deleteTodo, fetchTodos, updateTodo } from "../store/toDoSlice";
import EditToDoTask from "./EditToDoTask";

export default function ToDoTaskLists() {
  const userDetails = useSelector((state) => state.auth.userDetails);
  const toDoArr = useSelector((state) => state.toDo.todos);
  const dispatch = useDispatch();
  const [isEdit, setIsEdit] = useState(false);
  const [editedTask, setEditedTask] = useState({});
  const handleToggleComplete = (id, completed) => {
    dispatch(updateTodo({ _id: id, completed: !completed }));
  };

  const handleToggleEdit = (toDo) => {
    setEditedTask(toDo);
    setIsEdit(true);
  };

  return (
    <>
      {toDoArr ? (
        toDoArr.map((toDo, i) => {
          return (
            <div
              key={i}
              className="bg-black/10 shadow-xl/30  py-2 px-5 sm:w-2/3 mx-auto w-[97%] rounded-2xl text-white my-3.5 relative min-h-42"
            >
              <div
                onClick={(e) => `
            ${handleToggleComplete(toDo._id, toDo.completed)}
            ${e.preventDefault()}`}
              >
                {toDo.completed ? (
                  <img
                    src={chackBox}
                    className="w-5 absolute left-2 top-4 cursor-pointer"
                  />
                ) : (
                  <img
                    src={box}
                    className="w-9 absolute left-0 cursor-pointer"
                  />
                )}
              </div>
              <div className="flex justify-between flex-wrap mt-8">
                <div className="flex gap-4">
                  <h1>{`${i + 1}.`}</h1>
                  <h1
                    className={`text-wrap ${
                      toDo.completed ? "line-through" : ""
                    } min-h-9`}
                  >
                    {toDo.todo}
                  </h1>
                </div>
              </div>
              <div className="flex justify-end mt-7 gap-4.5 ps-2.5 pb-2.5">
                <div className="flex gap-7.5 justify-end">
                  <div>
                    <img
                      src={pencil}
                      alt="icon"
                      className="w-5 cursor-pointer"
                      onClick={(e) => `
            ${handleToggleEdit(toDo)}
            ${e.preventDefault()}`}
                    />
                  </div>
                  <img
                    src={deleteIcon}
                    alt=""
                    className="w-5 cursor-pointer"
                    onClick={(e) => `
            ${dispatch(deleteTodo({ id: toDo._id, token: userDetails.token }))}
            ${e.preventDefault()}`}
                  />
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <div
          key={i}
          className="bg-black/10 shadow-xl/30  py-2 px-5 sm:w-2/3 mx-auto w-[97%] rounded-2xl text-white my-3.5 relative"
        >
          No to Do avaleble
        </div>
      )}
      <EditToDoTask
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        editedTask={editedTask}
      />
      ;
    </>
  );
}
