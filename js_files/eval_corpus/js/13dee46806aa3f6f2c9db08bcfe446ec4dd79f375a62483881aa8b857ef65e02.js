
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};

function f1(a2, a3, a4) {

    a3[a2] = typeof v0;

    return v0;

}

new Worker(f1, { type: "function" });