import TimerListItem from "@/components/TimerListItem";

const TIMERS = [
  {
    id: 1,
    name: "Test 1",
    duration: 20,
  },
  {
    id: 2,
    name: "Test 2",
    duration: 30,
  },
  {
    id: 3,
    name: "Test 3",
    duration: 40,
  },
];

export default function TimerList() {
  return (
    <div className="flex flex-col md:grid grid-cols-2 gap-4">
      {TIMERS.map((timer) => (
        <TimerListItem key={timer.id} timer={timer} />
      ))}
    </div>
  );
}
