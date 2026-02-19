
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array);
FuzzerInjectionPoint(2);
new Int32Array(v1);
FuzzerInjectionPoint(3);