
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("b")["substring"](-2147483648, -2147483648);

function f5(a6, a7, a8) {

}

const v11 = [v3];

new Worker(f5, { arguments: v11, type: "function" });

const v15 = {};

v15.flushDenormals = v15;