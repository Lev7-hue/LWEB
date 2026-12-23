const form = document.querySelector("form");
const result = document.querySelector("output");
const f = form.elements;
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
f.outbound.min = f.inbound.min = today.toISOString().slice(0, 10);

function validate() {
  result.textContent = "";
  const city = input => input.value.trim().replace(/\s+/g," ").toLowerCase();
  for (const field of [f.from, f.to]) {
    field.setCustomValidity(/^\p{L}+(?:[ -]\p{L}+)*$/u.test(city(field)) ? "" : "Введите название города буквами.");
  }
  if (city(f.from) === city(f.to) && city(f.to)) f.to.setCustomValidity("Выберите другой город назначения.");
  f.inbound.min = f.outbound.value || f.outbound.min;
  f.person.setCustomValidity(/^\p{L}+(?:[-'’]\p{L}+)*(?: +\p{L}+(?:[-'’]\p{L}+)*)+$/u.test(f.person.value.trim()) ? "" : "Введите имя и фамилию.");
  const phone = f.phone.value.trim();
  const digits = phone.replace(/\D/g, "");
  const phoneFormat = /^\+?(?:\d+[ -]?)?\(\d{2,5}\)[ -]?\d+(?:[ -]\d+)*$|^\+?\d+(?:[ -]\d+)*$/;
  const validPhone = digits.length >= 10 && digits.length <= 15 && phoneFormat.test(phone);
  f.phone.setCustomValidity(validPhone ? "" : "Введите 10–15 цифр, например +7 (999) 123-45-67.");
  f.mail.setCustomValidity(/^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@]+\.[a-z]{2,}$/i.test(f.mail.value) ? "" : "Проверьте адрес почты.");
}
form.addEventListener("input", validate);
form.addEventListener("reset", () => {
  for (const field of form.elements) field.setCustomValidity?.("");
  f.inbound.min = f.outbound.min;
  result.textContent = "";
});
form.addEventListener("submit", event => {
  event.preventDefault();
  validate();
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form));
  form.reset();
  result.textContent = [
    "Данные заказа проверены",
    data.from.trim() + " → " + data.to.trim(),
    "Вылет: " + data.outbound + " · Обратно: " + (data.inbound || "без обратного билета"),
    "Пассажиров: " + data.count + " · " + data.cabin + " · " + data.bag,
    data.person.trim(), data.phone, data.mail, data.note.trim(), "Условия приняты"
  ].filter(Boolean).join("\n");
});
