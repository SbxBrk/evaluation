
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(7);
FuzzerInjectionPoint(2);
v3.lastIndexOf(1e-15);
FuzzerInjectionPoint(3);