const form = document.querySelector("#checkin-form");
const submitButton = form.querySelector('button[type="submit"]');
const errorMessage = document.querySelector("#form-error");
const resultCard = document.querySelector("#result-card");
const resultScore = document.querySelector("#result-score");

const isLocalHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const apiBase = window.location.protocol === "file:" || (isLocalHost && window.location.port !== "8000")
  ? "http://127.0.0.1:8000"
  : isLocalHost
    ? window.location.origin
    : "https://mental-health-score-pvw6.onrender.com";

function formatHours(value) {
  return Number.isInteger(Number(value)) ? String(value) : Number(value).toFixed(1);
}

document.querySelectorAll("[data-range]").forEach((range) => {
  const output = document.querySelector(`[data-output="${range.name}"]`);

  const updateRange = () => {
    const progress = ((Number(range.value) - Number(range.min)) / (Number(range.max) - Number(range.min))) * 100;
    range.style.setProperty("--range-progress", `${progress}%`);
    output.textContent = formatHours(range.value);
  };

  range.addEventListener("input", updateRange);
  updateRange();
});

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  errorMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorMessage.hidden = true;
  resultCard.hidden = true;

  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const payload = {
    age: Number(values.get("age")),
    gender: values.get("gender"),
    country: values.get("country"),
    academic_level: values.get("academic_level"),
    most_used_platform: values.get("most_used_platform"),
    purpose_of_use: values.get("purpose_of_use"),
    avg_daily_usage_hours: Number(values.get("avg_daily_usage_hours")),
    daily_unlocks: Number(values.get("daily_unlocks")),
    study_hours: Number(values.get("study_hours")),
    physical_activity_hours: Number(values.get("physical_activity_hours")),
    sleep_hours_per_night: Number(values.get("sleep_hours_per_night")),
    stress_level: values.get("stress_level"),
  };

  submitButton.disabled = true;
  submitButton.querySelector("span:first-child").textContent = "Putting your reflection together…";

  try {
    const response = await fetch(`${apiBase}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => null);
    if (!response.ok) {
      const detail = result && result.detail;
      const message = Array.isArray(detail)
        ? detail.map((item) => item.msg).join(" ")
        : typeof detail === "string" ? detail : "We couldn't complete your check-in. Please review your answers and try again.";
      throw new Error(message);
    }

    const score = result && result.predicted_mental_health_score;
    if (typeof score !== "number" || !Number.isFinite(score)) {
      throw new Error("The response didn't include a valid score. Please try again.");
    }

    resultScore.textContent = Number.isInteger(score) ? String(score) : score.toFixed(2);
    resultCard.hidden = false;
    resultCard.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (error) {
    showError(error instanceof TypeError
      ? "We couldn't reach the check-in service. Make sure the API is running, then try again."
      : error.message);
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span:first-child").textContent = "See my reflection";
  }
});
