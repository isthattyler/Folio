export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return month ? `${months[parseInt(month, 10) - 1]} ${year}` : year;
}

export function formatDateRange(start: string, end: string, current: boolean): string {
  const s = formatDate(start);
  const e = current ? "Present" : formatDate(end);
  if (!s && !e) return "";
  return `${s} — ${e}`;
}
