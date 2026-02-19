
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();

Object.defineProperty(v2, 1, { enumerable: true, value: -15 });

v2[15] = Array;

function f3(a4, a5) {

    return Array;

}

const v8 = [v2];

new Worker(f3, { arguments: v8, type: "function" });