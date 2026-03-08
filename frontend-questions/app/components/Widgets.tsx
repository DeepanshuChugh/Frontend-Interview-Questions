'use client';
import { useState } from "react";
import StopWatch from "./Stopwatch";

export default function Widgets() {
    const [stopWatches, setStopWatches] = useState<string[]>([]);
  return (
     <div>
      <h1>Widgets</h1>
     <button className="px-2 py-2 bg-blue-500 text-white rounded" onClick={() => setStopWatches([...stopWatches, Date.now().toString()])}>
        Add Stopwatch
      </button>

      <div className="grid grid-cols-3 gap-2 border-2 border-blue-300 p-4 m-4">
        {stopWatches.map((stopWatch) => (
          <div key={stopWatch}>
            <StopWatch />
          </div>
        ))}
      </div>
    </div>
  );
}