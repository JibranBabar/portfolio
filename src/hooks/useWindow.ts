import { useEffect, useState } from "react";

interface WindowSize {
  width: number;
  height: number;
}

const useWindow = (): WindowSize => {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const handleSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleSize);
    const scheduleInitial = window.requestAnimationFrame(() => handleSize());

    return () => {
      window.cancelAnimationFrame(scheduleInitial);
      window.removeEventListener("resize", handleSize);
    };
  }, []);

  return windowSize;
};

export default useWindow;
