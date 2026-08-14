const calculationHistory = [];

function add(a, b) {
    return a + b;
}
console.log (calculate(2,3, "+"));
console.log (calculate(10, 4, "-"));
console.log (calculate(6, 7, "*"));
console.log (calculate(20, 5, "/"));
displayHistory();
function subtract(a, b){
    return a - b;
}
function multiply(a, b){
    return a * b;
}
function addToHistory(operand1, operand2, operator, result) {
    calculationHistory.push({ operand1, operand2, operator, result });
}
function displayHistory(){
    if(calculationHistory.length === 0) {
        console.log("No calculations in history.");
    } else {
        console.log("Calculation History:");
        calculationHistory.forEach((calc, index) => {
            console.log(`${index + 1}. ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`);
        });
    }
}
function divide(a, b){
    if (b === 0) {
        return "Error: Division by zero is not allowed.";
    }
    return a / b;
}
function calculate(operand1, operand2, operator) {
     let result;
    if (operator === "+") {
        result = add(operand1, operand2);
    }else if (operator === "-") {result = subtract(operand1, operand2);
    }else if (operator === "*") {result = multiply(operand1, operand2);
    }else if (operator === "/") {result = divide(operand1, operand2);
    }else {
    console.log("Error: unknown operator."); return;
} 
addToHistory(operand1, operand2, operator, result); 
return result;
}