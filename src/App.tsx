import Timer from "@/components/Timer";

import TimerProvider from "@/providers/TimerProvider";

export default function App() {
  return (
    <TimerProvider>
      <main className="p-8">
        <Timer />
      </main>
    </TimerProvider>
  );
}
