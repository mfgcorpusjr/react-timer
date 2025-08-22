import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <h2 className="text-2xl font-bold">React Timer</h2>

      <Button variant="secondary" className="w-full md:w-auto">
        Start Timer
      </Button>
    </div>
  );
}
