
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(3);
FuzzerInjectionPoint(2);
v3.indexOf(9007199254740990);
FuzzerInjectionPoint(3);