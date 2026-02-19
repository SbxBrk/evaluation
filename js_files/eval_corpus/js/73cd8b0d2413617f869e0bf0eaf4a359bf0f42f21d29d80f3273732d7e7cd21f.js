
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

}

const v5 = new Worker(f1, { type: "function" });

v5.postMessage(81.14246765325925);