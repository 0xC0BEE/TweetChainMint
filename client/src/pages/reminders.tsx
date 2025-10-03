import { ReminderCard } from "@/components/reminder-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function Reminders() {
  const [view, setView] = useState<"upcoming" | "past">("upcoming");

  const upcomingReminders = [
    {
      id: "1",
      tweetAuthor: "elonmusk",
      tweetContent: "The most entertaining outcome is the most likely",
      reminderTime: "Oct 15, 2:00 PM",
      timeRemaining: "in 2 days",
    },
    {
      id: "2",
      tweetAuthor: "sama",
      tweetContent: "AI will be the most important technology of our lifetime",
      reminderTime: "Oct 10, 9:00 AM",
      timeRemaining: "in 6 days",
    },
  ];

  const pastReminders = [
    {
      id: "3",
      tweetAuthor: "naval",
      tweetContent: "Seek wealth, not money or status. Wealth is having assets that earn while you sleep.",
      reminderTime: "Oct 3, 9:00 AM",
      timeRemaining: "2h ago",
      isPastDue: true,
    },
    {
      id: "4",
      tweetAuthor: "paulg",
      tweetContent: "The best way to predict the future is to invent it.",
      reminderTime: "Oct 1, 3:00 PM",
      timeRemaining: "2d ago",
      isPastDue: true,
    },
  ];

  const currentReminders = view === "upcoming" ? upcomingReminders : pastReminders;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-1">Reminders</h1>
          <p className="text-muted-foreground">
            Manage your scheduled tweet reminders
          </p>
        </div>
        {pastReminders.length > 0 && (
          <Button variant="outline" size="sm" data-testid="button-clear-past">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Past Due
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Badge
          variant={view === "upcoming" ? "default" : "outline"}
          className="cursor-pointer hover-elevate active-elevate-2"
          onClick={() => setView("upcoming")}
          data-testid="badge-view-upcoming"
        >
          Upcoming ({upcomingReminders.length})
        </Badge>
        <Badge
          variant={view === "past" ? "default" : "outline"}
          className="cursor-pointer hover-elevate active-elevate-2"
          onClick={() => setView("past")}
          data-testid="badge-view-past"
        >
          Past Due ({pastReminders.length})
        </Badge>
      </div>

      <div className="space-y-4">
        {currentReminders.map((reminder) => (
          <ReminderCard
            key={reminder.id}
            {...reminder}
            onEdit={() => console.log("Edit reminder", reminder.id)}
            onCancel={() => console.log("Cancel reminder", reminder.id)}
          />
        ))}
      </div>
    </div>
  );
}
