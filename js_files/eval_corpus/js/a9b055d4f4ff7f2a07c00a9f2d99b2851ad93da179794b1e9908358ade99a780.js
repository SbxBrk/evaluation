
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(6);

const v5 = v2 + 4294967295;

new Worker(v5, { type: "string" });