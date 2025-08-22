import { Button } from "@/components/ui/button";

import { useTimerContext } from "@/providers/TimerProvider";

export default function Header() {
  const { isRunning, toggleTimers } = useTimerContext();

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <h2 className="text-2xl font-bold">React Timer</h2>

      <Button
        onClick={toggleTimers}
        variant="secondary"
        className="w-full md:w-auto"
      >
        {isRunning ? "Stop" : "Start"} Timer
      </Button>
    </div>
  );
}
