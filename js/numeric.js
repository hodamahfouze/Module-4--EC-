//validate numeric

investment = parseFloat(window.prompt("Enter investment amount as $ xxxx.xx"));
if(isNaN(investment)) {
    alert("Invalid investment amount. Please enter a numeric value.");
}
rate = parseFloat(window.prompt("Enter a number between 0 and  6% as xx.x %"));
if(isNaN(rate) && rate <= 0 && rate > 6) {
    alert("Invalid interest rate. Please enter a number between 0 and 6%.");
}
years = parseInt(window.prompt("Enter a number between 1 and 30"));
if(isNaN(years) && years < 1 && years > 30) {
    alert("Invalid number of years. Please enter a number between 1 and 30.");
}
