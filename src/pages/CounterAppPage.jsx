import { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="border-4 border-double border-black bg-amber-50 max-w-sm mx-auto mt-16 p-8 text-center">
        <h1 className="font-serif text-3xl font-black tracking-tight border-b-2 border-black pb-4 mb-6">
          Counter App
        </h1>
        <h2 className="font-serif text-8xl font-black leading-none tracking-tighter mb-8">
          {count}
        </h2>

        <div className="grid grid-cols-3 divide-x-2 divide-black border-t-2 border-b-2 border-black -mx-8">
          <button
            onClick={() => setCount((prev) => prev + 1)}
            className="py-3 font-serif text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-amber-50 transition-colors"
          >
            Increment
          </button>
          <button
            onClick={() => setCount(0)}
            className="py-3 font-serif text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-amber-50 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => setCount((prev) => Math.max(0, prev - 1))}
            className="py-3 font-serif text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-amber-50 transition-colors"
          >
            Decrement
          </button>
        </div>
      </div>
    </>
  );
}
