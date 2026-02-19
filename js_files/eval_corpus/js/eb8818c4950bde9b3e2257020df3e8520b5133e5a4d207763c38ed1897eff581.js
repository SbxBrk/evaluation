
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

function f1(a2, a3) {

    f0[typeof f1];

    return eval();

}

new Worker(f1, { type: "function" });