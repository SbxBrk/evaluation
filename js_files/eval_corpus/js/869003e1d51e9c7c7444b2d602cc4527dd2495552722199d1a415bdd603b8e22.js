
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2,0,-65537];

v1[2] = v1;

const v3 = v1 + 4294967295;

new Worker(v3, { type: "string" });