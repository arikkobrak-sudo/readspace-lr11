// Планувальник читання ReadSpace
const plannerForm = document.getElementById("planner-form");
const pagesInput = document.getElementById("planner-pages");
const minutesInput = document.getElementById("planner-minutes");
const paceSelect = document.getElementById("planner-pace");
const weekendsCheckbox = document.getElementById("planner-weekends");
const resultBox = document.getElementById("planner-result");

function calculatePlan() {
  const pages = parseFloat(pagesInput.value);
  const minutes = parseFloat(minutesInput.value);
  const pace = parseFloat(paceSelect.value);

  const pagesPerDay = (minutes / 60) * pace;
  const readingDays = Math.ceil(pages / pagesPerDay);

  // Без вихідних читаємо 5 днів із 7
  const calendarDays = weekendsCheckbox.checked
    ? readingDays
    : Math.ceil((readingDays / 5) * 7);

  const finishDate = new Date();
  finishDate.setDate(finishDate.getDate() + calendarDays - 1);

  resultBox.innerHTML = `
    <p class="font-semibold text-brand">Твій план читання</p>
    <p class="mt-3 text-3xl font-bold">${pagesPerDay} стор./день</p>
    <p class="mt-2">Темп: ${paceSelect.value} стор./год</p>
    <p class="mt-2">Днів читання: ${readingDays}</p>
    <p class="mt-2">Дата завершення: ${finishDate.toLocaleDateString("uk-UA")}</p>
  `;
}

pagesInput.addEventListener("input", calculatePlan);
minutesInput.addEventListener("input", calculatePlan);
paceSelect.addEventListener("change", calculatePlan);
weekendsCheckbox.addEventListener("change", calculatePlan);

calculatePlan();
