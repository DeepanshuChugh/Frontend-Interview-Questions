"use client";

import { useEffect, useState } from "react";
const duration = {
  red: 5,
  yellow1: 2,
  green: 5,
  yellow2: 2,
};

export default function TrafficLight() {
  const [light, setLight] = useState("red");
  const [time, setTime] = useState(duration.red);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev === 1) {
          switch (light) {
            case "red":
              setLight("yellow1");
              return duration.yellow1;
            case "yellow1":
              setLight("green");
              return duration.green;
            case "green":
              setLight("yellow2");
              return duration.yellow2;
            case "yellow2":
              setLight("red");
              return duration.red;

            default:
              return prev;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [light]);

  return (
    <div className="flex justify-center">
      <div className="border-2 border-red-300 min-h-80 w-24 flex flex-col items-center justify-center gap-4 bg-blue-100 rounded-lg p-4">
        {["red", "yellow", "green"].map((color) => (
          <div
            key={color}
            className={`w-16 h-16 rounded-full ${
              (light === "yellow1" || light === "yellow2") && color === "yellow"
                ? "bg-yellow-500"
                : light === color
                  ? color === "red"
                    ? "bg-red-500"
                    : "bg-green-500"
                  : "bg-gray-300"
            }`}
          />
        ))}

        <p className="font-bold text-black">{time}s</p>
      </div>
    </div>
  );
}
