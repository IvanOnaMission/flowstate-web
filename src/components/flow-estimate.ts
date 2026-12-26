export function monthlyEffort(jobs: string, minutes: string) {
  if (!/^\d{1,6}$/.test(jobs) || !/^\d{1,5}$/.test(minutes)) return null;
  const total = Number(jobs) * Number(minutes);
  return { hours: Math.floor(total / 60), minutes: total % 60 };
}
