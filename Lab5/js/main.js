function delivery(day, hour) {
  const morning = "с 08:00 до 16:00";
  if (day === 6) return "Завтра, в понедельник, " + morning;
  if (hour < 8) return "Сегодня " + morning;
  if (hour < 16) return "Сегодня после 16:00";
  return (day === 5 ? "Послезавтра, в понедельник, " : "Завтра ") + morning;
}

function product(numbers) {
  let stop = numbers.length - 1;
  while (stop >= 0 && Math.cos(numbers[stop]) <= 0) stop--;
  if (stop < 0) return "Нет элемента с положительным косинусом";
  if (stop === 0) return "Перед найденным элементом нет чисел";
  let value = 1;
  for (let i = 0; i < stop; i++) value *= numbers[i];
  return Number.isFinite(value) ? value : "Переполнение";
}

function processNumbers(text) {
  const parts = text.trim().split(/\s+/);
  const numbers = [];
  for (const token of parts) {
    const n = Number(token.replace(",", "."));
    if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(token) || !Number.isSafeInteger(Math.trunc(n)))
      return "Проверьте числа и разделители.";
    numbers[numbers.length] = n;
  }
  const a = product(numbers);
  const remaining = numbers.filter(n => {
    const digits = String(Math.abs(Math.trunc(n)));
    return digits !== digits.split("").reverse().join("");
  });
  return "А. " + a + "\nБ. " + (remaining.join("  ") || "Массив пуст");
}

function repeats(text) {
  const counts = new Map();
  for (const char of text) counts.set(char, (counts.get(char) || 0) + 1);
  const found = [];
  for (const [char, count] of counts) {
    if (count > 1) found.push((char === " " ? "пробел" : char) + " × " + count);
  }
  return found.join(", ") || "Повторов нет";
}

const tasks = [form => delivery(form.querySelector("select").selectedIndex, form.querySelector("input").valueAsNumber),
  form => processNumbers(form.querySelector("input").value),
  form => repeats(form.querySelector("input").value)];
document.querySelectorAll("form").forEach((form, i) => {
  const output = form.querySelector("output");
  form.oninput = () => output.textContent = "";
  form.onsubmit = event => {
    event.preventDefault();
    output.textContent = tasks[i](form);
  };
});
