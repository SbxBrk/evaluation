
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(255);
FuzzerInjectionPoint(2);
new Int8Array(v3);
FuzzerInjectionPoint(3);