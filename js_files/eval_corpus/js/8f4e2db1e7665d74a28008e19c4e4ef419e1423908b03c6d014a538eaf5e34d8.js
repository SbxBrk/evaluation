
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    return a2;

}

const v7 = ["function",1000000000000.0,"function"];

const v8 = { arguments: v7, type: "function" };

v8.flushDenormals = Worker;

new Worker(f1, v8);