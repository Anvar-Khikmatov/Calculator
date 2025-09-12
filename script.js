
const display = document.body.querySelector('.display');
const numButtons = document.body.querySelectorAll('.num');   
const opButtons = document.body.querySelectorAll('.operator');   
const result = document.body.querySelector('.result');   
const clear = document.body.querySelector('.clear');   
const dot = document.body.querySelector('.dot');   
const undo = document.body.querySelector('.undo');   
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeClass = document.querySelector('.darkMode');
const switchLabel = document.querySelector('.switch');
const slider = document.querySelector('.slider');

let num1 = "";
let num2 = "";
let sum = "";
let operator = "";
let isOperator = false;
let isResult = false;
let isDecimal = false;



darkModeToggle.addEventListener('change', function() {
    document.body.classList.toggle('dark');
});

function formatNumberWithCommas(numStr) {
    if (!numStr) return "";
    
    // Check if it's a decimal number
    if (numStr.includes('.')) {
        const parts = numStr.split('.');
        return Number(parts[0]).toLocaleString() + '.' + parts[1]   ;
    }
    
    // Format integer numbers
    return Number(numStr).toLocaleString();
}


function operate(n1, n2, op) {
    n1 = Number(n1);
    n2 = Number(n2);

    if (op === "+") sum = n1 + n2;
    if (op === "-") sum = n1 - n2;
    if (op === "×") sum = n1 * n2;
    if (op === "÷") sum = n2 === 0 ? "Cannot divide by 0" : n1 / n2;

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


// toggle.addEventListener("change", () => {
//   document.documentElement.classList.toggle("dark", toggle.checked);
// });


numButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = button.getAttribute('data-num');
          
        if (isResult) {
            display.textContent = "0";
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
    
        if (isOperator) {
            num2 += value;
            display.textContent = formatNumberWithCommas(num1) + operator + formatNumberWithCommas(num2);
        } else {
            num1 += value;
            display.textContent = formatNumberWithCommas(num1);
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
        
        display.textContent = formatNumberWithCommas(num1) + value;
        isOperator = true;
        operator = value;
    })
})


result.addEventListener('click', () => {
    if (num1 !== "" && num2 === "" && operator === "") {
        display.textContent = "0";
        return;
    }
    operate(num1, num2, operator)
    isResult = true;
})


undo.addEventListener('click', () => {
    
    if (isResult) {
        display.textContent = "0";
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
        display.textContent = formatNumberWithCommas(num1) + operator + formatNumberWithCommas(num2);
        return;
    }
    // Undo operator if present
    if (operator !== "" && num2 === "") {
        operator = "";
        display.textContent = formatNumberWithCommas(num1);
        isOperator = false;
        return;
    }
    // Undo num1 if present
    if (num1 !== "") {
        num1 = num1.slice(0, -1)
        if (num1 === "" || num1 === operator) {
            display.textContent = "0";
            return;
    }
        display.textContent = formatNumberWithCommas(num1);
        return;
    }
    // If everything is empty, clear all
    display.textContent = "0";
    sum = "";
    isOperator = false;
    isResult = false;
    isDecimal = false;
});



clear.addEventListener('click', () => {
    display.textContent = "0";
    num1 = "";
    num2 = "";
    sum = 0;
    isOperator = false;
    isResult = false;
    isDecimal = false
    
})






