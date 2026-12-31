// Pure booking logic, testable with Node.
function toggleSeat(selected, booked, seat) {
  if (booked.includes(seat)) return selected;
  return selected.includes(seat) ? selected.filter((s) => s !== seat) : [...selected, seat];
}

function totalPrice(selected, price) {
  return selected.length * price;
}

if (typeof module !== "undefined") {
  module.exports = { toggleSeat, totalPrice };
}
