import TimerListItem from "@/components/TimerListItem";

import { useTimerContext } from "@/providers/TimerProvider";

export default function TimerList() {
  const { timers } = useTimerContext();

  return (
    <div className="flex flex-col md:grid grid-cols-2 gap-4">
      {timers.map((timer) => (
        <TimerListItem key={timer.id} timer={timer} />
      ))}
    </div>
  );
}
