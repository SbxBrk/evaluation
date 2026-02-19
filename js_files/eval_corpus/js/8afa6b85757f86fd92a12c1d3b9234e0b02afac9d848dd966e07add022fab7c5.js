
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v6 = new SharedArrayBuffer(6);

const v7 = new v3(v6);

new Float64Array(v7);