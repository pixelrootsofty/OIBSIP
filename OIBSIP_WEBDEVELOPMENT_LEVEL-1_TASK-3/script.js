function convertTemp() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const unit = document.getElementById("unitInput").value;
  let resultText = "";
  if (isNaN(temp)) {
    resultText = "Please enter a valid number!";
  } else {
    if (unit === "fahrenheit") {
      const c = ((temp - 32) * 5 / 9).toFixed(4);
      const k = ( (temp - 32) * 5 / 9 + 273.15 ).toFixed(4);
      resultText = `${temp}°F = ${c}°C, ${k}K`;
    } else if (unit === "celsius") {
      const f = ((temp * 9 / 5) + 32).toFixed(4);
      const k = (temp + 273.15).toFixed(4);
      resultText = `${temp}°C = ${f}°F, ${k}K`;
    } else if (unit === "kelvin") {
      const c = (temp - 273.15).toFixed(4);
      const f = ((temp - 273.15) * 9 / 5 + 32).toFixed(4);
      resultText = `${temp}K = ${c}°C, ${f}°F`;
    }
  }
  document.getElementById("result").innerText = resultText;
}
