import React, { useEffect, useState } from 'react';

function Timer() {
  const [sec, setsec] = useState(0);
  const [min, setmin] = useState(0);
  const [hour, sethour] = useState(0);

  useEffect(() => {
    const countdownDate = new Date('May 30, 2027 23:59:59').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance <= 0) {
        clearInterval(interval);
        sethour(0);
        setmin(0);
        setsec(0);
        return;
      }

      sethour(Math.floor(distance / (1000 * 60 * 60)));
      setmin(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
      setsec(Math.floor((distance % (1000 * 60)) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div style={{ backgroundColor: '#ffffff', padding: '5px' }} className="text-center">
        <p style={{ fontSize: '30px', color: 'black' }}>
          Sale Ends In {hour} hr {min} min {sec} sec
        </p>
      </div>
    </>
  );
}

export default Timer;

