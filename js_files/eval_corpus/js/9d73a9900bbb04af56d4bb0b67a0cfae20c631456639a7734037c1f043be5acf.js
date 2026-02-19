
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

const v3 = [];

new Worker(f0, { arguments: v3, type: "function" });