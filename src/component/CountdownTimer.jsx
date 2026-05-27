import React, { useState, useEffect } from 'react';

export default function CountdownTimer() {
  // Set target date to 223 days in the future (matching your screenshot)
  const [timeLeft, setTimeLeft] = useState({
    days: 223,
    hours: 11,
    mins: 18,
    secs: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        
        clearInterval(timer);
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown-container">
      <div className="countdown-item">
        <span className="number">{timeLeft.days}</span>
        <span className="label">days</span>
      </div>
      <div className="countdown-item">
        <span className="number">{String(timeLeft.hours).padStart(2, '0')}</span>
        <span className="label">hours</span>
      </div>
      <div className="countdown-item">
        <span className="number">{String(timeLeft.mins).padStart(2, '0')}</span>
        <span className="label">mins</span>
      </div>
      <div className="countdown-item">
        <span className="number">{String(timeLeft.secs).padStart(2, '0')}</span>
        <span className="label">secs</span>
      </div>
    </div>
  );
}