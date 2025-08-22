import readlineSync from "readline-sync";
// ---------- Задача 1: функции ----------
const add = (a: number, b: number): number => a + b;
const subtract = (a: number, b: number): number => a - b;
const multiply = (a: number, b: number): number => a * b;
const divide = (a: number, b: number): number => {
    if (b === 0) {
        throw new Error("Division by zero"); // лучше выбросить ошибку
    }
    return a / b;
};
console.log("=== Task 1: Functions ===");
console.log("add(2, 3) =", add(2, 3));           // 5
console.log("subtract(10, 4) =", subtract(10, 4)); // 6
console.log("multiply(3, 7) =", multiply(3, 7));   // 21
console.log("divide(20, 5) =", divide(20, 5));     // 4

// ---------- Задача 2: интерфейс ----------
interface Operation {
    name: string;
    symbol: string;
    operate: (a: number, b: number) => number;
}
console.log("\n=== Task 2: Interface Example ===");
const exampleOp: Operation = { name: "Test Add", symbol: "+", operate: add };
console.log(exampleOp.name, ":", exampleOp.operate(4, 6)); // Test Add : 10


// ---------- Задача 3: массив операций ----------
const operations: Operation[] = [
    { name: "Addition",       symbol: "+", operate: add },
    { name: "Subtraction",    symbol: "-", operate: subtract },
    { name: "Multiplication", symbol: "*", operate: multiply },
    { name: "Division",       symbol: "/", operate: divide },
];
console.log("\n=== Task 3: Operations Array ===");
operations.forEach(op => {
    console.log(`${op.name} (${op.symbol}): 8 ${op.symbol} 2 =`, op.operate(8, 2));
});
// Addition (+): 8 + 2 = 10
// Subtraction (-): 8 - 2 = 6
// Multiplication (*): 8 * 2 = 16
// Division (/): 8 / 2 = 4

// ---------- Задача 4: функция calculate ----------
function calculate(opSymbol: string, a: number, b: number): number {
    const op = operations.find(o => o.symbol === opSymbol);
    if (!op) {
        throw new Error(`Unknown operation: ${opSymbol}`);
    }
    return op.operate(a, b);
}
console.log("\n=== Task 4: Calculate Function ===");
console.log("calculate('+', 7, 3) =", calculate("+", 7, 3)); // 10
console.log("calculate('-', 7, 3) =", calculate("-", 7, 3)); // 4
console.log("calculate('*', 7, 3) =", calculate("*", 7, 3)); // 21
console.log("calculate('/', 7, 3) =", calculate("/", 7, 3)); // 2.333...
try {
    console.log("calculate('%', 7, 3) =", calculate("%", 7, 3));
} catch (e: any) {
    console.error("Error:", e.message); // Unknown operation
}


// ---------- Задача 5: ввод через readline-sync ----------

const input = readlineSync.question("Enter expression (e.g. 5 * 10): ").trim();
const match = input.match(/^([+-]?\d+(?:\.\d+)?)\s*([+\-*/])\s*([+-]?\d+(?:\.\d+)?)$/);

if (!match) {
    console.log("Invalid expression. Example: 5 * 10");
    process.exit(1);
}

const a =  Number(match[1]);
const symbol = match[2];
const b = Number(match[3]);

try {
    const result = calculate(symbol, a, b);
    console.log(`${a} ${symbol} ${b} = ${result}`);
} catch (e: any) {
    console.error("Error:", e.message);
}
// Пример: вводим  5 * 10
// Ожидаем:  5 * 10 = 50
// Пример: вводим  5 + 10
// Ожидаем:  5 + 10 = 15
// Пример: вводим  15 - 7
// Ожидаем:  15 - 7 = 8
// Пример: вводим  5 * 5
// Ожидаем:  5 * 5 = 25
// Пример: вводим  5 / 10
// Ожидаем:  25 / 5 = 5

// Пример: вводим  20 / 0
// Ожидаем: Error: Division by zero.
// Пример: вводим  5 % 2
// Ожидаем: Error: Unknown operation: %.
// Пример: вводим  abc + 5
// Ожидаем: Invalid expression. Example: 5 * 10


