
// SCIENTIFIC CALCULATOR


let expression = "";
let result = "0";

let angleMode = "DEG";
let inverseMode = false;

let history = [];



// DOM ELEMENTS


const expressionDisplay =
    document.getElementById("expression");

const resultDisplay =
    document.getElementById("result");

const modeDisplay =
    document.getElementById("modeDisplay");

const angleBtn =
    document.getElementById("angleBtn");

const themeBtn =
    document.getElementById("themeBtn");

const copyBtn =
    document.getElementById("copyBtn");

const historyBtn =
    document.getElementById("historyBtn");

const historyPanel =
    document.getElementById("historyPanel");

const historyList =
    document.getElementById("historyList");

const clearHistoryBtn =
    document.getElementById("clearHistory");



// UPDATE DISPLAY


function updateDisplay() {

    expressionDisplay.textContent =
        expression || "0";

    resultDisplay.textContent =
        result;

    modeDisplay.textContent =
        angleMode;
}



// ADD VALUE

function addValue(value) {

    if (result !== "0" &&
        expression === "") {

        expression = result;
    }

    expression += value;

    result = expression;

    updateDisplay();
}



// CLEAR

function clearAll() {

    expression = "";

    result = "0";

    updateDisplay();
}



// DELETE


function deleteLast() {

    expression =
        expression.slice(0, -1);

    result =
        expression || "0";

    updateDisplay();
}



// ANGLE CONVERSION


function toRadians(value) {

    return angleMode === "DEG"
        ? value * Math.PI / 180
        : value;
}


function fromRadians(value) {

    return angleMode === "DEG"
        ? value * 180 / Math.PI
        : value;
}



// FACTORIAL


function factorial(n) {

    if (n < 0 || !Number.isInteger(n)) {
        throw new Error(
            "Factorial requires a non-negative integer"
        );
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    let answer = 1;

    for (let i = 2; i <= n; i++) {
        answer *= i;
    }

    return answer;
}



// FORMAT NUMBER

function formatNumber(number) {

    if (!Number.isFinite(number)) {
        throw new Error("Math error");
    }

    if (Math.abs(number) < 1e-12) {
        number = 0;
    }

    return Number(
        number.toPrecision(12)
    ).toString();
}



// GET LAST NUMBER


function getLastNumber() {

    const match =
        expression.match(
            /(-?\d*\.?\d+)$/
        );

    if (!match) {
        return null;
    }

    return {
        value: Number(match[1]),
        start: match.index
    };
}


// APPLY FUNCTION

function applyFunction(func) {

    const data = getLastNumber();

    if (!data) {
        throw new Error("Enter a number first");
    }

    let value = data.value;
    let answer;

    switch (func) {

        case "sin":

            answer = inverseMode
                ? fromRadians(Math.asin(value))
                : Math.sin(toRadians(value));

            break;


        case "cos":

            answer = inverseMode
                ? fromRadians(Math.acos(value))
                : Math.cos(toRadians(value));

            break;


        case "tan":

            answer = inverseMode
                ? fromRadians(Math.atan(value))
                : Math.tan(toRadians(value));

            break;


        case "asin":

            answer =
                fromRadians(Math.asin(value));

            break;


        case "acos":

            answer =
                fromRadians(Math.acos(value));

            break;


        case "atan":

            answer =
                fromRadians(Math.atan(value));

            break;


        case "log":

            answer =
                Math.log10(value);

            break;


        case "ln":

            answer =
                Math.log(value);

            break;


        case "sqrt":

            answer =
                Math.sqrt(value);

            break;


        case "abs":

            answer =
                Math.abs(value);

            break;


        case "exp":

            answer =
                Math.exp(value);

            break;


        default:

            throw new Error(
                "Unknown function"
            );
    }

    const formatted =
        formatNumber(answer);

    expression =
        expression.slice(0, data.start)
        + formatted;

    result = formatted;

    updateDisplay();
}



// SQUARE

function square() {

    const data = getLastNumber();

    if (!data) {
        throw new Error("Enter a number");
    }

    const answer =
        data.value ** 2;

    const formatted =
        formatNumber(answer);

    expression =
        expression.slice(0, data.start)
        + formatted;

    result = formatted;

    updateDisplay();
}



// RECIPROCAL


function reciprocal() {

    const data = getLastNumber();

    if (!data || data.value === 0) {
        throw new Error("Invalid reciprocal");
    }

    const answer =
        1 / data.value;

    const formatted =
        formatNumber(answer);

    expression =
        expression.slice(0, data.start)
        + formatted;

    result = formatted;

    updateDisplay();
}



// PERCENT


function percentage() {

    const data = getLastNumber();

    if (!data) {
        throw new Error("Enter a number");
    }

    const answer =
        data.value / 100;

    const formatted =
        formatNumber(answer);

    expression =
        expression.slice(0, data.start)
        + formatted;

    result = formatted;

    updateDisplay();
}



// SIGN

function changeSign() {

    const data = getLastNumber();

    if (!data) {
        return;
    }

    let value = data.value;

    value *= -1;

    const formatted =
        formatNumber(value);

    expression =
        expression.slice(0, data.start)
        + formatted;

    result = formatted;

    updateDisplay();
}



// POWER


function power() {

    expression += "^";

    result = expression;

    updateDisplay();
}



// REPLACE CONSTANT


function addConstant(type) {

    let value;

    if (type === "PI") {
        value = Math.PI;
    }

    if (type === "E") {
        value = Math.E;
    }

    expression += value;

    result = expression;

    updateDisplay();
}



// SAFE EXPRESSION EVALUATION


function evaluateExpression() {

    let exp = expression;

    if (!exp) {
        return;
    }

    // Replace display symbols
    exp = exp
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/π/g, "Math.PI")
        .replace(/\be\b/g, "Math.E")
        .replace(/\^/g, "**");

    // Allow only calculator characters
    if (!/^[0-9+\-*/().\sMathPIE]*$/.test(exp)) {
        throw new Error("Invalid expression");
    }

    const answer =
        Function(
            `"use strict"; return (${exp})`
        )();

    return formatNumber(answer);
}



// CALCULATE


function calculate() {

    try {

        const oldExpression =
            expression;

        const answer =
            evaluateExpression();

        result = answer;

        expression = "";

        addHistory(
            oldExpression,
            answer
        );

        updateDisplay();

    } catch (error) {

        result = "Error";

        updateDisplay();

        setTimeout(() => {

            if (result === "Error") {
                result = "0";
                updateDisplay();
            }

        }, 1200);
    }
}



// HISTORY

function addHistory(
    oldExpression,
    answer
) {

    history.unshift({
        expression: oldExpression,
        result: answer
    });

    if (history.length > 30) {
        history.pop();
    }

    renderHistory();
}


function renderHistory() {

    if (history.length === 0) {

        historyList.innerHTML =
            `<p class="empty-history">
                No calculations yet
             </p>`;

        return;
    }

    historyList.innerHTML =
        history.map(
            (item, index) => {

                return `
                    <div
                        class="history-item"
                        data-index="${index}"
                    >

                        <div class="history-expression">
                            ${escapeHTML(item.expression)}
                        </div>

                        <div class="history-result">
                            = ${escapeHTML(item.result)}
                        </div>

                    </div>
                `;
            }
        ).join("");

    document
        .querySelectorAll(".history-item")
        .forEach(item => {

            item.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            item.dataset.index
                        );

                    expression =
                        history[index].result;

                    result =
                        history[index].result;

                    updateDisplay();
                }
            );
        });
}

function escapeHTML(text) {

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}



// BUTTON EVENTS

document
    .querySelectorAll(
        "[data-value]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                addValue(
                    button.dataset.value
                );

            }
        );
    });



// SCIENTIFIC FUNCTIONS


document
    .querySelectorAll(
        "[data-function]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                try {

                    applyFunction(
                        button.dataset.function
                    );

                } catch (error) {

                    result = "Error";

                    updateDisplay();

                    setTimeout(() => {
                        result = "0";
                        updateDisplay();
                    }, 1200);
                }

            }
        );
    });



// ACTION BUTTONS


document
    .querySelectorAll(
        "[data-action]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const action =
                    button.dataset.action;

                try {

                    switch (action) {

                        case "clear":
                            clearAll();
                            break;

                        case "delete":
                            deleteLast();
                            break;

                        case "calculate":
                            calculate();
                            break;

                        case "square":
                            square();
                            break;

                        case "power":
                            power();
                            break;

                        case "factorial": {

                            const data =
                                getLastNumber();

                            if (!data) {
                                throw new Error();
                            }

                            const answer =
                                factorial(data.value);

                            const formatted =
                                formatNumber(answer);

                            expression =
                                expression.slice(
                                    0,
                                    data.start
                                ) + formatted;

                            result = formatted;

                            updateDisplay();

                            break;
                        }

                        case "percent":
                            percentage();
                            break;

                        case "reciprocal":
                            reciprocal();
                            break;

                        case "sign":
                            changeSign();
                            break;

                        case "inverse":

                            inverseMode =
                                !inverseMode;

                            button.classList.toggle(
                                "active",
                                inverseMode
                            );

                            break;
                    }

                } catch (error) {

                    result = "Error";

                    updateDisplay();

                    setTimeout(() => {
                        result = "0";
                        updateDisplay();
                    }, 1200);
                }

            }
        );
    });



// CONSTANTS

document
    .querySelectorAll(
        "[data-constant]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                addConstant(
                    button.dataset.constant
                );

            }
        );
    });



// DEG / RAD


angleBtn.addEventListener(
    "click",
    () => {

        angleMode =
            angleMode === "DEG"
                ? "RAD"
                : "DEG";

        angleBtn.textContent =
            angleMode;

        updateDisplay();
    }
);



// THEME


themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light"
        );

        const isLight =
            document.body.classList.contains(
                "light"
            );

        themeBtn.textContent =
            isLight ? "🌙" : "☀️";
    }
);



// COPY


copyBtn.addEventListener(
    "click",
    async () => {

        try {

            await navigator.clipboard.writeText(
                result
            );

            copyBtn.textContent =
                "Copied!";

            setTimeout(() => {

                copyBtn.textContent =
                    "Copy";

            }, 1000);

        } catch {
            copyBtn.textContent =
                "Failed";
        }
    }
);



// HISTORY TOGGLE

historyBtn.addEventListener(
    "click",
    () => {

        historyPanel.classList.toggle(
            "hidden"
        );

        if (
            historyPanel.style.display ===
            "none"
        ) {

            historyPanel.style.display =
                "block";

        } else {

            historyPanel.style.display =
                "none";
        }
    }
);



// CLEAR HISTORY


clearHistoryBtn.addEventListener(
    "click",
    () => {

        history = [];

        renderHistory();
    }
);



// KEYBOARD SUPPORT

document.addEventListener(
    "keydown",
    event => {

        const key =
            event.key;

        if (
            /[0-9+\-*/().]/.test(key)
        ) {

            addValue(key);

            return;
        }

        if (key === "Enter") {

            event.preventDefault();

            calculate();

            return;
        }

        if (key === "Backspace") {

            deleteLast();

            return;
        }

        if (key === "Escape") {

            clearAll();

            return;
        }

        if (key === "%") {

            percentage();

            return;
        }

    }
);



// INITIALIZE


updateDisplay();
renderHistory();
