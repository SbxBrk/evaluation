
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    f0 = f0;

    return [Uint16Array];

}

new Worker(f0, { type: "function" });