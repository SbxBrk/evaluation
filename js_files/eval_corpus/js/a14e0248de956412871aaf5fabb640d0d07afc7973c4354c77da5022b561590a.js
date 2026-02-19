
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(2187);

v3[2024] = -9007199254740991;

function f4(a5, a6) {

    return Array;

}

const v9 = [v3];

new Worker(f4, { arguments: v9, type: "function" });