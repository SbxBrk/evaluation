
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Object.seal(Int32Array);
FuzzerInjectionPoint(2);
new v2(v2);
FuzzerInjectionPoint(3);