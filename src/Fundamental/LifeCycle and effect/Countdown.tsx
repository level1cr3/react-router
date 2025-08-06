import { useEffect, useState } from "react";

type Props = {
  hour: number;
  minute: number;
  second: number;
};

const Countdown = ({ hour, minute, second }: Props) => {
  const [over, setOver] = useState(false);
  const [paused, setPaused] = useState(true);
  const [[h, m, s], setTime] = useState([hour, minute, second]);

  const tick = () => {
    if (paused || over) {
      return;
    }
    /* 
     * useEffect runs the very first time, but since pause is true it does nothing.
     * it doesn't run second time because the unmount function clears the interval.
     * but when i click start the value of state changes and it re-renders the UI.
           but this time pause is false. so the value in timer changes by minus one. and when value changes of timer this also re-renders the UI. 
           hence creating cycle which only stops when it is paused or over
    */

    if (h === 0 && m === 0 && s === 0) {
      setOver(true);
    } else if (m === 0 && s === 0) {
      setTime([h - 1, 59, 59]);
    } else if (s === 0) {
      setTime([h, m - 1, 59]);
    } else {
      setTime([h, m, s - 1]);
    }
  };

  useEffect(() => {
    const ticker = setInterval(tick, 1000);
    return () => clearInterval(ticker);
  });

  const handlePause = () => setPaused(!paused);

  const handleReset = () => {
    setTime([hour, minute, second]);
    setPaused(true);
    setOver(false);
  };

  const format = (val: number) => val.toString().padStart(2, "0");

  return (
    <>
      <h1>{`${format(h)}:${format(m)}:${format(s)}`}</h1>
      <button onClick={handlePause}>{paused ? "Start" : "Pause"}</button>
      <button onClick={handleReset} style={{ marginInline: 10 }}>
        Reset
      </button>
    </>
  );
};

export default Countdown;
