
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    a2 ^ a2;

    return a2;

}

const v8 = new Worker(f0, { type: "function" });

v8.terminate(f0);

v8.getMessage();