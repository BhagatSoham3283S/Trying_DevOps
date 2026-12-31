const $ = (id) => document.getElementById(id);
const SEATS = [..."ABCDE"].flatMap((row) => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => row + n));
let movies = [];
let selected = [];

// Every call is a real request, so user actions show up in server logs.
async function getJson(file) {
  const res = await fetch(file, { cache: "no-store" });
  if (!res.ok) throw new Error(res.status);
  return res.json();
}

async function showServer() {
  try {
    const { name, version } = await getJson("instance.json");
    $("server").textContent = `Served by ${name} (v${version})`;
  } catch {
    $("server").textContent = "Server not reachable";
  }
}

const key = () => `booked-${$("movie").value}`;

function booked() {
  try {
    return JSON.parse(localStorage.getItem(key())) || [];
  } catch {
    return [];
  }
}

function render() {
  const taken = booked();
  const movie = movies.find((m) => m.id === $("movie").value);
  $("seats").replaceChildren(
    ...SEATS.map((seat) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = seat;
      button.disabled = taken.includes(seat);
      button.className = selected.includes(seat) ? "seat picked" : "seat";
      button.addEventListener("click", () => {
        selected = toggleSeat(selected, taken, seat);
        $("message").textContent = "";
        render();
      });
      return button;
    })
  );
  $("total").textContent = `${selected.length} seat(s) | ₹${totalPrice(selected, movie.price)}`;
  $("book").disabled = selected.length === 0;
}

$("movie").addEventListener("change", () => {
  selected = [];
  $("message").textContent = "";
  render();
  showServer();
});

$("book").addEventListener("click", async () => {
  await showServer();
  try {
    localStorage.setItem(key(), JSON.stringify([...booked(), ...selected]));
    $("message").textContent = `Booked: ${selected.join(", ")}`;
  } catch {
    $("message").textContent = "Your browser blocked storage, so the booking was not saved.";
  }
  selected = [];
  render();
});

async function start() {
  try {
    movies = await getJson("movies.json");
    $("movie").replaceChildren(...movies.map((m) => new Option(`${m.title} (₹${m.price})`, m.id)));
    render();
  } catch {
    $("message").textContent = "Could not load movies. Run this through a web server.";
  }
  showServer();
}

start();
