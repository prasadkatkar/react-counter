import { useState } from "react";
export function MyButton() {
  const [count, setCount] = useState(0);

  function HandleClick() {
    setCount(count + 1);
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <h1 className="text-3xl font-bold">{count}</h1>
      <button className="bg-gray-500 p-2" onClick={HandleClick}>
        Click Me
      </button>
    </div>
  );
}
