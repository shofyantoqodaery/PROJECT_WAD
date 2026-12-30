export const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

export const getInitials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
