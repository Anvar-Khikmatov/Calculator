
const display = document.body.querySelector('.display');
const numButtons = document.body.querySelectorAll('.num');   
const opButtons = document.body.querySelectorAll('.operator');   
const result = document.body.querySelector('.result');   
const clear = document.body.querySelector('.clear');   
const dot = document.body.querySelector('.dot');   
const undo = document.body.querySelector('.undo');   


let num1 = "";
let num2 = "";
let sum = "";
let operator;
let isOperator = false;
let isResult = false;
let isDecimal = false;




numButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = button.getAttribute('data-num');
          
        if (isResult) {
            display.textContent = "";
            num1 = "";
            num2 = "";
            sum = 0;
            isOperator = false;
            isResult = false;
            isDecimal = false;
        }

        if (value !== null) {
            if (value === '.') {
                if (isDecimal) return;
                isDecimal = true;                
            }
        }

    
        display.textContent = display.textContent.toLocaleString() + value;
        
    
        if (isOperator) {
            num2 += value;
        } else {
            num1 += value;
        }
    })
})


opButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = button.getAttribute('data-op');
       
       isDecimal = false; 

       if (isResult)  isResult = false; 
       
        if (isOperator && num2 !== "") {         
            operate(num1, num2, operator);
            num1 = String(sum); 
            num2 = "";
        } 
        
        display.textContent += value;
        isOperator = true;
        operator = value;
    })
})


result.addEventListener('click', () => {
    operate(num1, num2, operator)
    isResult = true;
})


clear.addEventListener('click', () => {
    display.innerHTML = "";
    num1 = "";
    num2 = "";
    sum = 0;
    isOperator = false;
    isResult = false;
    isDecimal = false
    
})


undo.addEventListener('click', () => {
    // If result is displayed, clear everything
    if (isResult) {
        display.textContent = "";
        num1 = "";
        num2 = "";
        sum = "";
        operator = "";
        isOperator = false;
        isResult = false;
        isDecimal = false;
        return;
    }
    // Undo num2 if present
    if (num2 !== "" && operator !== "") {
        num2 = num2.slice(0, -1);
        display.textContent = num1 + operator + num2;
        return;
    }
    // Undo operator if present
    if (operator !== "" && num2 === "") {
        operator = "";
        display.textContent = num1;
        isOperator = false;
        return;
    }
    // Undo num1 if present
    if (num1 !== "") {
        num1 = num1.slice(0, -1);
        display.textContent = num1;
        return;
    }
    // If everything is empty, clear all
    display.textContent = "";
    sum = "";
    isOperator = false;
    isResult = false;
    isDecimal = false;
});







function operate(n1, n2, op) {
    n1 = Number(n1);
    n2 = Number(n2);

    if (op === "+") sum = n1 + n2;
    if (op === "-") sum = n1 - n2;
    if (op === "*") sum = n1 * n2;
    if (op === "/") sum = n2 === 0 ? "Cannot divide by 0" : n1 / n2;

    getSum(sum);
}   



function getSum(sumPara) {
    if (typeof sumPara === "number") {
        display.textContent = Number.isInteger(sumPara) ? sumPara.toLocaleString() : Number(sumPara.toFixed(2)).toLocaleString();
    } else {
        display.textContent = sumPara; // "Error"
    }
    return sumPara;
}




