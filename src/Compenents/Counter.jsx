import React, { useState } from "react";

const Counter = () => {
  const [count, setcount] = useState(0);
  function increment() {
    setcount(count + 1);
    console.log(count);
  }
  function decrement() {
    // in this if condition is optional. I used it beacause i donot see any counter in website which show negative value
    if (count > 0) {
      setcount(count - 1);
      console.log(count);
    }
  }
  function reset() {
    setcount(0);
    console.log(count);
  }
  return (
    <div className="flex  flex-col p-10 text-center">
      <p>{count}</p>
      <div className="flex gap-7 m-auto">
        <button
          onClick={increment}
          className="px-4 py-1 rounded text-white bg-blue-700 hover:cursor-pointer hover:bg-blue-800"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-1 rounded text-white bg-blue-700 hover:cursor-pointer hover:bg-blue-800"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="px-4 py-1 rounded text-white bg-blue-700 hover:cursor-pointer hover:bg-blue-800"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
