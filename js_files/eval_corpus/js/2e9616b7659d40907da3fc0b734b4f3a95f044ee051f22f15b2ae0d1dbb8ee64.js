
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(3568);
FuzzerInjectionPoint(2);
Int32Array.from(v2);
FuzzerInjectionPoint(3);