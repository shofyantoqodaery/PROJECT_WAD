const FIRST_HOUR = 8;
const LAST_HOUR = 20;
const MAX_DAYS_AHEAD = 90;

// Format YYYY-MM-DD menurut jam lokal, sesuai kebutuhan <input type="date">
function toDateValue(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function getDateRange() {
  const last = new Date();
  // Dikurangi satu hari, supaya jam berapa pun di hari terakhir masih dalam batas server.
  last.setDate(last.getDate() + MAX_DAYS_AHEAD - 1);
  return { min: toDateValue(new Date()), max: toDateValue(last) };
}

export const toSchedule = (date, hour) =>
  new Date(`${date}T${String(hour).padStart(2, "0")}:00:00`);

// Jam yang masih bisa dipilih pada tanggal tertentu
export function getAvailableHours(date) {
  if (!date) return [];
  const hours = [];
  for (let hour = FIRST_HOUR; hour <= LAST_HOUR; hour++) {
    if (toSchedule(date, hour) > new Date()) hours.push(hour);
  }
  return hours;
}

export const formatHour = (hour) => `${String(hour).padStart(2, "0")}.00`;
