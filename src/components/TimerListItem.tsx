import { useState, useEffect, useRef } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { useTimerContext } from "@/providers/TimerProvider";

import { type Timer } from "@/types";
import { formatTime } from "@/utils/time";

type TimerListItemProps = {
  timer: Timer;
};

export default function TimerListItem({ timer }: TimerListItemProps) {
  const [secondsLeft, setSecondsLeft] = useState(timer.duration);
  const interval = useRef<NodeJS.Timeout | undefined>(undefined);

  const { isRunning } = useTimerContext();

  useEffect(() => {
    if (isRunning) {
      interval.current = setInterval(() => {
        setSecondsLeft((prevSecondsLeft) => {
          if (prevSecondsLeft <= 1) {
            clearInterval(interval.current);
            return 0;
          }
          return prevSecondsLeft - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval.current);
    }

    return () => clearInterval(interval.current);
  }, [isRunning]);

  return (
    <Card className="shadow-none">
      <CardContent className="space-y-4">
        <h3 className="font-semibold text-center">{timer.name}</h3>
        <Progress value={(secondsLeft / timer.duration) * 100} />
        <p className="text-sm text-center">{formatTime(secondsLeft)}</p>
      </CardContent>
    </Card>
  );
}
