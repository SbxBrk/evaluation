
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-2,0,-65537] + ("string").charCodeAt();

new Worker(v3, { type: "string" });