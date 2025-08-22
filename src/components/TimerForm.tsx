import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useTimerContext } from "@/providers/TimerProvider";

export default function TimerForm() {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  const { addTimer } = useTimerContext();

  const handleAddTimer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    addTimer({ id: Date.now(), name, duration: +duration });

    setName("");
    setDuration("");
  };

  return (
    <form onSubmit={handleAddTimer} className="space-y-4">
      <div>
        <label htmlFor="name" className="text-sm">
          Name
        </label>
        <Input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="name" className="text-sm">
          Duration (secs)
        </label>
        <Input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
      </div>

      <Button
        disabled={name.trim().length === 0 || duration.trim().length === 0}
        className="w-full"
      >
        Add Timer
      </Button>
    </form>
  );
}
