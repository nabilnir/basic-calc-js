function calculator(input1, input2, operation) {
    // Input validation
    if (typeof input1 !== "number" || typeof input2 !== "number" || typeof operation !== "string") {
        return "First two inputs must be numbers and the third must be a string (operation)";
    }

    let result;
    switch (operation.toLowerCase()) {
        case "sum":
            result = input1 + input2;
            break;
        case "diff":
            result = input1 - input2;
            break;
        case "multi":
            result = input1 * input2;
            break;
        case "div":
            result = input2 !== 0 ? input1 / input2 : "Cannot divide by zero";
            break;
        case "modu":
            result = input2 !== 0 ? input1 % input2 : "Cannot modulo by zero";
            break;
        case "exponen":
            result = input1 ** input2;
            break;
        case "sroot":
            result = Math.sqrt(input1);
            break;
        case "croot":
            result = Math.cbrt(input1);
            break;
        case "sqr":
            result = input1 ** 2;
            break;
        case "cube":
            result = input1 ** 3;
            break;
        case "nthroot":
            result = input2 !== 0 ? Math.pow(input1, 1 / input2) : "Root index cannot be zero";
            break;
        default:
            return "Invalid operation. Supported: sum, diff, multi, div, modu, exponen, sroot, croot, sqrt, cube, nthroot";
    }

    console.log("Result is = " + result);
    return result;
}

// Example Usage
calculator(4, 5, "sqr");      
calculator(8, 2, "div");       
calculator(27, 3, "nthroot"); 
