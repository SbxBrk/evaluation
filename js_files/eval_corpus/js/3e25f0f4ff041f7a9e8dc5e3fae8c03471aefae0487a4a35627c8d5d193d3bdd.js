
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(3);
FuzzerInjectionPoint(2);
v2["includes"](1000000000000.0);
FuzzerInjectionPoint(3);