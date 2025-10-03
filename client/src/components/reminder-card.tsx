import { Clock, Trash2, Edit } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ReminderCardProps {
  id: string;
  tweetAuthor: string;
  tweetContent: string;
  reminderTime: string;
  timeRemaining: string;
  isPastDue?: boolean;
  onEdit?: () => void;
  onCancel?: () => void;
}

export function ReminderCard({
  id,
  tweetAuthor,
  tweetContent,
  reminderTime,
  timeRemaining,
  isPastDue = false,
  onEdit,
  onCancel,
}: ReminderCardProps) {
  return (
    <Card
      className={cn(
        "p-4 hover-elevate active-elevate-2",
        isPastDue && "border-chart-3"
      )}
      data-testid={`card-reminder-${id}`}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "h-10 w-10 rounded-lg flex items-center justify-center",
          isPastDue ? "bg-chart-3/10" : "bg-primary/10"
        )}>
          <Clock className={cn(
            "h-5 w-5",
            isPastDue ? "text-chart-3" : "text-primary"
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium">@{tweetAuthor}</span>
            {isPastDue && (
              <Badge variant="destructive" className="text-xs">
                Past Due
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {tweetContent}
          </p>
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              <span className="font-medium">{timeRemaining}</span>
              <span className="mx-1">·</span>
              <span>{reminderTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={onEdit}
                data-testid={`button-edit-reminder-${id}`}
              >
                <Edit className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={onCancel}
                data-testid={`button-cancel-reminder-${id}`}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
