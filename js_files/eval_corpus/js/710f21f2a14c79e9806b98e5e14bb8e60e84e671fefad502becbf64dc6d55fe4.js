
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(2000);
FuzzerInjectionPoint(2);
new Uint16Array(v2);
FuzzerInjectionPoint(3);