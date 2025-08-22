import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import TimerForm from "@/components/TimerForm";
import TimerList from "@/components/TimerList";

export default function Timer() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardContent className="space-y-8">
        <Header />

        <TimerForm />

        <TimerList />
      </CardContent>
    </Card>
  );
}
