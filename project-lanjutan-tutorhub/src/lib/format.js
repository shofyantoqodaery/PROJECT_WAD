export const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

export const getInitials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export const formatSchedule = (value) =>
  new Date(value).toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });

export const formatTime = (value) =>
  new Date(value).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
