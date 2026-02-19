
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    return f1(a2, { e: -1n });

}

new Worker(f1, { type: "function" });