const form = document.getElementById("converter-form");
const input = document.getElementById("temperature");
const unit = document.getElementById("unit");
const error = document.getElementById("error");
const results = {
  celsius: document.getElementById("celsius"),
  fahrenheit: document.getElementById("fahrenheit"),
  kelvin: document.getElementById("kelvin")
};

function format(value) {
  return Number(value.toFixed(2)).toString();
}

function convertToCelsius(value, fromUnit) {
  if (fromUnit === "C") return value;
  if (fromUnit === "F") return (value - 32) * 5 / 9;
  return value - 273.15;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  error.textContent = "";
  const rawValue = input.value.trim();

  if (rawValue === "" || !Number.isFinite(Number(rawValue))) {
    error.textContent = "Please enter a valid numeric temperature.";
    return;
  }

  const value = Number(rawValue);
  const celsius = convertToCelsius(value, unit.value);

  if (celsius < -273.15) {
    error.textContent = "That value is below absolute zero. Please enter a physically valid temperature.";
    return;
  }

  const fahrenheit = (celsius * 9 / 5) + 32;
  const kelvin = celsius + 273.15;

  results.celsius.textContent = format(celsius);
  results.fahrenheit.textContent = format(fahrenheit);
  results.kelvin.textContent = format(kelvin);
});

input.addEventListener("input", function () {
  error.textContent = "";
});
