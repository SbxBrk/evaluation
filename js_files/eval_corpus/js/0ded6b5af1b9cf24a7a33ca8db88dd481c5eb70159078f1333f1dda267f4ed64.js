
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(2339);
FuzzerInjectionPoint(2);
v2.includes(2339);
FuzzerInjectionPoint(3);