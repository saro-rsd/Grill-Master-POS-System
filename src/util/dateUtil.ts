export function isSameDay(date: string | Date, day: Date): boolean {
  return new Date(date).toDateString() === day.toDateString();
}

export function formatOrderTime(iso: string, now = new Date()): string {
  const date = new Date(iso);

  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isSameDay(date, now)) return time;

  const day = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
  return `${day}, ${time}`;
}