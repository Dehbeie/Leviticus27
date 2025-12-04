function calculateShekel() {
  const gender = document.getElementById("gender").value;
  const age = Number(document.getElementById("age").value);
  const resultDiv = document.getElementById("result");

  if (!gender || isNaN(age)) {
    resultDiv.textContent = "Please select a gender and enter a valid age.";
    return;
  }

  let shekels;

  if (gender === "male") {
    if (age <= 5) shekels = 5;
    else if (age <= 20) shekels = 20;
    else if (age <= 60) shekels = 50;
    else shekels = 15;
  } else if (gender === "female") {
    if (age <= 5) shekels = 3;
    else if (age <= 20) shekels = 10;
    else if (age <= 60) shekels = 30;
    else shekels = 10;
  }

  resultDiv.textContent = `You are to pay ${shekels} shekels of silver.`;
}

