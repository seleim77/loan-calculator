const result = document.getElementById("result");
const loanInput = document.getElementById("loanAmount");
const interestInput = document.getElementById("interestRate");
const monthsInput = document.getElementById("months");

calculateLoan();

loanInput.addEventListener("change", calculateLoan);
interestInput.addEventListener("change", calculateLoan);
monthsInput.addEventListener("change", calculateLoan);

function calculateLoan() {
    const loan = Number(loanInput.value);
    const interest = Number(interestInput.value);
    const months = Number(monthsInput.value);

    let monthlyInterest = (loan * (interest * 0.01)) / months;

    result.innerText = (loan / months + monthlyInterest).toFixed(2);

}