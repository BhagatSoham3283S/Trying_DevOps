const STORAGE_KEY = "devops-progress";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function save(done) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  } catch {
    // Storage blocked: progress lasts only until the page is closed.
  }
}

let done = load();

function render() {
  const list = document.getElementById("steps");
  list.replaceChildren(
    ...STEPS.map((step) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      const box = document.createElement("input");
      const text = document.createElement("span");

      box.type = "checkbox";
      box.checked = done.includes(step);
      box.addEventListener("change", () => {
        done = toggleStep(done, step);
        save(done);
        render();
      });
      text.textContent = step;

      label.append(box, text);
      li.append(label);
      return li;
    })
  );

  const percent = percentDone(done);
  document.getElementById("bar").value = percent;
  document.getElementById("summary").textContent = `${percent}% complete`;
}

document.getElementById("reset").addEventListener("click", () => {
  done = [];
  save(done);
  render();
});

const { version, environment } = window.APP_CONFIG;
document.getElementById("build-info").textContent =
  `Version ${version} | Environment: ${environment}`;

render();
