"use client";
import React, { useEffect, useState } from "react";

const CHARS = "!<>-_\\\\/[]{}—=+*^?#_";

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
}

export default function ScrambleText({
  text,
  className = "",
  duration = 800,
  delay = 0,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;

    timeoutId = setTimeout(() => {
      let iteration = 0;
      const step = text.length / (duration / 30); // update every 30ms

      intervalId = setInterval(() => {
        setDisplayText(() => {
          return text
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              // Skip spaces to keep the word shapes somewhat intact
              if (letter === " ") return " ";
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("");
        });

        if (iteration >= text.length) {
          clearInterval(intervalId);
          setDisplayText(text); 
        }
        
        iteration += step;
      }, 30);

    }, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, duration, delay]);

  return (
    <span className={className}>
      {displayText === "" ? <span className="opacity-0">{text}</span> : displayText}
    </span>
  );
}
