import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TimerForm() {
  return (
    <form className="space-y-4">
      <div>
        <label htmlFor="name" className="text-sm">
          Name
        </label>
        <Input type="text" />
      </div>

      <div>
        <label htmlFor="name" className="text-sm">
          Duration
        </label>
        <Input type="number" />
      </div>

      <Button className="w-full">Add Timer</Button>
    </form>
  );
}
