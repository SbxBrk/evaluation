
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(3127);
FuzzerInjectionPoint(2);
JSON.stringify(v2.toString());
FuzzerInjectionPoint(3);