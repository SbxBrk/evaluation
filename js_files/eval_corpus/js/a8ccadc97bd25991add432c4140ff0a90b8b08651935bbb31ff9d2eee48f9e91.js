
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(3038);
FuzzerInjectionPoint(2);
v3[2236] = -9007199254740991;
FuzzerInjectionPoint(3);
Int8Array.from(v3);
FuzzerInjectionPoint(4);