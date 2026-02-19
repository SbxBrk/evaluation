
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Float16Array;

const v7 = new SharedArrayBuffer(6);

const v8 = new v4(v7);

new Float64Array(v8);