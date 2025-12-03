// src/utils/conversionUtils.js

// --- Helper Functions ---
const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
const isOperator = (char) => ['+', '-', '*', '/', '^'].includes(char);
const isOperand = (char) => /[a-zA-Z0-9]/.test(char);

// --- 1. Infix to Postfix (from previous example) ---
export const infixToPostfix = (infix) => {
    // ... (logic provided in previous response, assumes correct infix syntax)
    let output = ""; let stack = []; const expression = infix.replace(/\s/g, '');
    for (let i = 0; i < expression.length; i++) {
        let char = expression[i];
        if (isOperand(char)) output += char;
        else if (char === '(') stack.push(char);
        else if (char === ')') {
            while (stack.length > 0 && stack[stack.length - 1] !== '(') { output += stack.pop(); }
            if (stack.length > 0 && stack[stack.length - 1] === '(') stack.pop();
        } else if (isOperator(char)) {
            while (stack.length > 0 && precedence[char] <= precedence[stack[stack.length - 1]]) { output += stack.pop(); }
            stack.push(char);
        }
    }
    while (stack.length > 0) { output += stack.pop(); }
    return output;
};

// --- 2. Infix to Prefix ---
// Key: Reverse infix, swap brackets, convert to postfix, reverse result.
export const infixToPrefix = (infix) => {
    let reversedInfix = infix.split('').reverse().join('');
    // Swap all ( with ) and vice versa in the reversed string
    reversedInfix = reversedInfix.replace(/\(/g, 'TEMP').replace(/\)/g, '(').replace(/TEMP/g, ')');

    // Use the existing infixToPostfix logic on the modified string
    let postfixResult = infixToPostfix(reversedInfix);

    // Reverse the result back to get prefix notation
    return postfixResult.split('').reverse().join('');
};

// --- 3. Postfix to Infix & Postfix to Prefix ---
export const postfixToInfix = (postfix) => {
    const stack = [];
    const expression = postfix.replace(/\s/g, '');

    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];

        if (isOperand(char)) {
            stack.push(char);
        } else if (isOperator(char)) {
            const op2 = stack.pop();
            const op1 = stack.pop();
            // Wrap in parentheses to ensure correct precedence in infix form
            const infixSubexpression = `(${op1}${char}${op2})`;
            stack.push(infixSubexpression);
        }
    }
    return stack.pop(); // The final infix expression
};

export const postfixToPrefix = (postfix) => {
    const stack = [];
    const expression = postfix.replace(/\s/g, '');

    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];

        if (isOperand(char)) {
            stack.push(char);
        } else if (isOperator(char)) {
            const op2 = stack.pop();
            const op1 = stack.pop();
            // Prefix order: operator comes first
            const prefixSubexpression = `${char}${op1}${op2}`;
            stack.push(prefixSubexpression);
        }
    }
    return stack.pop();
};

// --- 4. Prefix to Postfix & Prefix to Infix ---
// Key: Iterate from right to left for prefix
export const prefixToPostfix = (prefix) => {
    const stack = [];
    const expression = prefix.replace(/\s/g, '');

    // Iterate from right to left
    for (let i = expression.length - 1; i >= 0; i--) {
        const char = expression[i];

        if (isOperand(char)) {
            stack.push(char);
        } else if (isOperator(char)) {
            const op1 = stack.pop();
            const op2 = stack.pop();
            // Postfix order: operands come first, then operator
            const postfixSubexpression = `${op1}${op2}${char}`;
            stack.push(postfixSubexpression);
        }
    }
    return stack.pop();
};

export const prefixToInfix = (prefix) => {
    const stack = [];
    const expression = prefix.replace(/\s/g, '');

    // Iterate from right to left
    for (let i = expression.length - 1; i >= 0; i--) {
        const char = expression[i];

        if (isOperand(char)) {
            stack.push(char);
        } else if (isOperator(char)) {
            const op1 = stack.pop();
            const op2 = stack.pop();
            // Infix order: (operand operator operand)
            const infixSubexpression = `(${op1}${char}${op2})`;
            stack.push(infixSubexpression);
        }
    }
    return stack.pop();
};



/** Binary to Decimal */
export function binaryToDecimal(binStr) {
    if (!/^[01]+$/.test(binStr)) throw new Error("Binary input must only contain 0 or 1");
    return parseInt(binStr, 2).toString(10);
}

/** Binary to Hexadecimal */
export function binaryToHex(binStr) {
    if (!/^[01]+$/.test(binStr)) throw new Error("Binary input must only contain 0 or 1");
    const decimalValue = parseInt(binStr, 2);
    return decimalValue.toString(16).toUpperCase();
}



/** Decimal to Binary */
export function decimalToBinary(decStr) {
    const num = Number(decStr);
    if (!Number.isInteger(num) || num < 0) throw new Error("Decimal input must be a non-negative integer");
    return num.toString(2);
}

/** Decimal to Fraction */
/** 
 * Accurate Decimal to Fraction for Terminating Decimals 
 * using Greatest Common Divisor (GCD) logic.
 */
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

export function decimalToFraction(decStr) {
    const num = Number(decStr);
    if (isNaN(num)) throw new Error("Input must be a valid decimal number");

    const isNegative = decStr.startsWith('-');
    const cleanStr = isNegative ? decStr.substring(1) : decStr;

    // Split into whole and decimal parts
    const parts = cleanStr.split('.');
    const whole = parts[0] ? parseInt(parts[0], 10) : 0;
    const decimalPart = parts[1] || '';

    // Denominator is power of 10 based on decimal length
    const denominator = Math.pow(10, decimalPart.length);
    const numerator = parseInt(decimalPart, 10) || 0;

    // Combine whole number with the fractional numerator
    let totalNumerator = whole * denominator + numerator;

    // Simplify the fraction using GCD
    const commonDivisor = gcd(totalNumerator, denominator);
    const simplifiedNumerator = totalNumerator / commonDivisor;
    const simplifiedDenominator = denominator / commonDivisor;

    // Format output
    if (isNegative) {
        return `-${simplifiedNumerator}/${simplifiedDenominator}`;
    } else {
        return `${simplifiedNumerator}/${simplifiedDenominator}`;
    }
}

/** Decimal to Hexadecimal  */
export function decimalToHex(decStr) {
    const num = Number(decStr);
    if (!Number.isInteger(num) || num < 0) throw new Error("Decimal input must be a non-negative integer");
    return num.toString(16).toUpperCase();
}

/** Decimal to Octal */
export function decimalToOctal(decStr) {
    const num = Number(decStr);
    if (!Number.isInteger(num) || num < 0) throw new Error("Decimal input must be a non-negative integer");
    return num.toString(8);
}

/** Decimal to Percent */
export function decimalToPercent(decStr) {
    const num = Number(decStr);
    if (isNaN(num)) throw new Error("Input must be a valid decimal number");
    return (num * 100).toFixed(2) + '%';
}


/** Fraction to Decimal */
/** 
 * Fraction to Decimal Conversion
 * Takes a fraction string "N/D" (e.g., "1/2" or "-3/4") 
 * and returns the decimal value as a string (e.g., "0.5" or "-0.75").
 */
export function fractionToDecimal(fracStr) {
    // Basic input cleaning (removes spaces like "1 / 2")
    const cleanStr = fracStr.replace(/\s/g, ''); 

    // Handle case where input is just a single number (e.g., "5")
    if (!cleanStr.includes('/')) {
        const num = Number(cleanStr);
        if (isNaN(num)) {
            throw new Error("Input must be a valid number or fraction format (N/D).");
        }
        return cleanStr; // Already a decimal/whole number string
    }

    const parts = cleanStr.split('/');
    if (parts.length !== 2) {
        throw new Error("Fraction input must be in the form 'numerator/denominator' (e.g., 1/2)");
    }

    const numerator = Number(parts[0]);
    const denominator = Number(parts[1]);

    if (isNaN(numerator) || isNaN(denominator)) {
        throw new Error("Numerator and denominator must be valid numbers.");
    }
    
    if (denominator === 0) {
        throw new Error("Denominator cannot be zero (division by zero error).");
    }

    // Perform the division and convert back to a string for display
    return (numerator / denominator).toString();
}


/** Fraction to Percent */
export function fractionToPercent(fracStr) {
    const decimalValue = fractionToDecimal(fracStr);
    const num = Number(decimalValue);
    return (num * 100).toFixed(2) + '%';
}



/** Hexadecimal to Decimal */
export function hexToDecimal(hexStr) {
    if (!/^[0-9a-fA-F]+$/.test(hexStr)) throw new Error("Hex input must only contain hex digits (0-9, a-f)");
    return parseInt(hexStr, 16).toString(10);
}


/** Octal to Decimal  */

export function octalToDecimal(octStr) {
    if (!/^[0-7]+$/.test(octStr)) throw new Error("Octal input must only contain digits 0-7");
    return parseInt(octStr, 8).toString(10);
}




 