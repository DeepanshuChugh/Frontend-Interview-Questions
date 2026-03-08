    import { useRef, useState } from "react";

    export default function StopWatch() {
    const [time, setTime] = useState(0);
    const intervalRef =useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number| null>(null);
    const [isRunning, setIsRunning] = useState(false);

    function startStopWatch() {
        if (intervalRef.current !== null) return;

        startTimeRef.current = Date.now() - time;

        intervalRef.current = setInterval(() => {
        if (startTimeRef.current !== null) {
            setTime(Date.now() - startTimeRef.current);
        }
        }, 10);
        setIsRunning(true);
    }
    function resetStopWatch() {
        if (intervalRef.current!==null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        }
        setTime(0);
        startTimeRef.current = null;
        setIsRunning(false);
    }
    function pauseStopWatch() {
        if (intervalRef.current!==null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsRunning(false);
        }
    }

    const minutes = String(Math.floor(time / 60000)).padStart(2, "0");
    const seconds = String(Math.floor((time % 60000) / 1000)).padStart(2, "0");
    const milliSeconds = String(Math.floor((time % 1000) / 10)).padStart(2, "0");

   return (
 <div className="flex flex-col items-center gap-4 border-2 border-green-300 p-4 m-4 rounded-lg">
  <h1 className="text-lg font-semibold">
    {minutes}m {seconds}s {milliSeconds}ms
  </h1>

  <div className="flex gap-3">
    <button
      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition cursor-pointer"
      onClick={!isRunning ? startStopWatch : pauseStopWatch}
    >
      {!isRunning ? "Start" : "Pause"}
    </button>

    <button
      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition cursor-pointer"
      onClick={resetStopWatch}
    >
      Reset
    </button>
  </div>
</div>
)
}
