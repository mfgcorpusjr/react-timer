import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { type Timer } from "@/types";

type TimerListItemProps = {
  timer: Timer;
};

export default function TimerListItem({ timer }: TimerListItemProps) {
  return (
    <Card className="shadow-none">
      <CardContent className="space-y-4">
        <h3 className="font-semibold text-center">{timer.name}</h3>
        <Progress value={33} />
      </CardContent>
    </Card>
  );
}
