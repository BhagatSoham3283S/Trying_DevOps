// Pure logic with no DOM access, so it can be tested in CI with Node.
const STEPS = ["Git", "CI/CD", "Docker", "Kubernetes", "Terraform", "Ansible", "AWS"];

function toggleStep(done, step) {
  return done.includes(step) ? done.filter((s) => s !== step) : [...done, step];
}

function percentDone(done, steps = STEPS) {
  if (steps.length === 0) return 0;
  const count = steps.filter((s) => done.includes(s)).length;
  return Math.round((count / steps.length) * 100);
}

if (typeof module !== "undefined") {
  module.exports = { STEPS, toggleStep, percentDone };
}
