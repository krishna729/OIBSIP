document.getElementById("convertBtn").addEventListener("click", function() {
  const inputTemp = parseFloat(document.getElementById("tempInput").value);
  const unitFrom = document.getElementById("unitFrom").value;
  const resultDiv = document.getElementById("result");

 if (isNaN(inputTemp)) {
  resultDiv.innerHTML = `
    <i class="fa-solid fa-triangle-exclamation" style="color: #FFD43B;"></i>
    Please enter a valid number!
  `;
  return;
}


  let celsius, fahrenheit, kelvin;

  // Convert input to all units
  if (unitFrom === "C") {
    celsius = inputTemp;
    fahrenheit = (inputTemp * 9/5) + 32;
    kelvin = inputTemp + 273.15;
  } else if (unitFrom === "F") {
    celsius = (inputTemp - 32) * 5/9;
    fahrenheit = inputTemp;
    kelvin = (inputTemp - 32) * 5/9 + 273.15;
  } else if (unitFrom === "K") {
    celsius = inputTemp - 273.15;
    fahrenheit = (inputTemp - 273.15) * 9/5 + 32;
    kelvin = inputTemp;
  }

  resultDiv.innerHTML = `
    <p><strong>Converted Temperatures:</strong></p>
    <p><i class="fa-solid fa-temperature-low" style="color: #ec0909;"></i> ${celsius.toFixed(2)} °C</p>
    <p><i class="fa-solid fa-fire-flame-curved" style="color: #ff4d00;"></i> ${fahrenheit.toFixed(2)} °F</p>
    <p><i class="fa-solid fa-snowflake" style="color: #B197FC;"></i> ${kelvin.toFixed(2)} K</p>
  `;
});
