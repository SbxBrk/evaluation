
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(16);
FuzzerInjectionPoint(2);
const v3 = { ...v2 };
FuzzerInjectionPoint(3);