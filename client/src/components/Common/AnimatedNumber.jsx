import { useState, useEffect } from "react";

function AnimatedNumber({
  value,
  duration = 1500,
  prefix = "",
  suffix = "",
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = Number(value);

    if (end === 0) {
      setDisplayValue(0);
      return;
    }

    const increment = end / 60;
    const interval = duration / 60;

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        clearInterval(timer);
        setDisplayValue(end);
      } else {
        setDisplayValue(start);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <>
      {prefix}
      {Math.round(displayValue).toLocaleString()}
      {suffix}
    </>
  );
}

export default AnimatedNumber;