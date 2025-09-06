import React, { useState, useEffect } from 'react';

export default function TaskTimer({ taskId }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((sec) => sec + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <span style={{ marginLeft: '10px' }}>Timer: {seconds}s</span>;
}
