import { ReminderCard } from "../reminder-card";

export default function ReminderCardExample() {
  return (
    <div className="p-8 bg-background space-y-4 max-w-2xl">
      <ReminderCard
        id="1"
        tweetAuthor="elonmusk"
        tweetContent="The most entertaining outcome is the most likely"
        reminderTime="Oct 15, 2:00 PM"
        timeRemaining="in 2 days"
        onEdit={() => console.log("Edit reminder")}
        onCancel={() => console.log("Cancel reminder")}
      />
      <ReminderCard
        id="2"
        tweetAuthor="naval"
        tweetContent="Seek wealth, not money or status. Wealth is having assets that earn while you sleep."
        reminderTime="Oct 3, 9:00 AM"
        timeRemaining="2h ago"
        isPastDue={true}
        onEdit={() => console.log("Edit reminder")}
        onCancel={() => console.log("Cancel reminder")}
      />
    </div>
  );
}
