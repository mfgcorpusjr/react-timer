import {
  useState,
  createContext,
  useContext,
  type PropsWithChildren,
} from "react";

import { type Timer } from "@/types";

type TimerContextProps = {
  isRunning: boolean;
  timers: Timer[];
  addTimer: (timer: Timer) => void;
  toggleTimers: () => void;
};

const TimerContext = createContext<TimerContextProps | undefined>(undefined);

export const useTimerContext = () => {
  const context = useContext(TimerContext);

  if (!context) {
    throw new Error("useTimerContext must be used within a TimerProvider");
  }

  return context;
};

export default function TimerProvider({ children }: PropsWithChildren) {
  const [isRunning, setIsRunning] = useState(false);
  const [timers, setTimers] = useState<Timer[]>([]);

  const addTimer = (timer: Timer) => {
    setTimers((timers) => [...timers, timer]);
  };

  const toggleTimers = () => {
    setIsRunning((isRunning) => !isRunning);
  };

  return (
    <TimerContext.Provider
      value={{ isRunning, timers, addTimer, toggleTimers }}
    >
      {children}
    </TimerContext.Provider>
  );
}
