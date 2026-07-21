export function timeRemaining(deadlineIso) {
  const diffMs = new Date(deadlineIso).getTime() - Date.now();
  const overdue = diffMs < 0;
  const abs = Math.abs(diffMs);
  const hours = Math.floor(abs / (1000 * 60 * 60));
  const mins = Math.floor((abs % (1000 * 60 * 60)) / (1000 * 60));
  const label = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  return { overdue, label };
}

export function relativeAge(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export const STATUS_ORDER = ["Submitted", "Assigned", "In Progress", "Resolved"];

export function nextStatus(current) {
  const i = STATUS_ORDER.indexOf(current);
  return STATUS_ORDER[Math.min(i + 1, STATUS_ORDER.length - 1)];
}
