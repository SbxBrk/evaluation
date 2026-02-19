
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(3127);
FuzzerInjectionPoint(2);
v3.includes(9007199254740991);
FuzzerInjectionPoint(3);