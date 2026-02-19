
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(16);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(v3);
FuzzerInjectionPoint(3);
new Int16Array(v5);
FuzzerInjectionPoint(4);