import { useState } from "react";
import "./App.css";
import { MyButton } from "./components/MyButton";

function App() {
  const [newIteam, setNewIteam] = useState();
  const [todos, setTodos] = useState([
    { id: 1, todo: "item 1" },
    { id: 2, todo: "item 2" },
    { id: 3, todo: "item 3" },
  ]);

  function handleSubmit(e) {
    e.preventDefault();
    // console.log(newIteam);
    if (!newIteam.trim()) return;
    const newTodo = {
      id: Date.now(),
      todo: newIteam,
    };

    setTodos([...todos, newTodo]);
    setNewIteam("");
  }

  function onDelete(id) {
    const newTodo = todos.filter((item) => item.id !== id);
    setTodos(newTodo);
  }

  return (
    <div className="">
      <MyButton />
      <form className="new-itam flex w-full flex-col gap-2 p-4">
        <input
          type="text"
          placeholder="add Todo"
          className="bg-pink-200 rounded-2xl p-2"
          value={newIteam}
          onChange={(e) => {
            setNewIteam(e.target.value);
          }}
        />
      </form>
      <div className="p-4 pt-0">
        <button
          className="bg-blue-400 w-full rounded-2xl"
          onClick={handleSubmit}
        >
          Add
        </button>
      </div>
      <h1 className="p-4 font-bold">Todo List</h1>
      <ul className="p-4 gap-4 w-full flex flex-col">
        {todos.map((item) => {
          return (
            <li key={item.id}>
              <label className="mr-2">
                <input type="checkbox" className="cursor-pointer mr-2" />
                {item.todo}
              </label>
              <button
                className="text-sm bg-red-400"
                onClick={(e) => {
                  onDelete(item.id);
                  // console.log(e);
                }}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
