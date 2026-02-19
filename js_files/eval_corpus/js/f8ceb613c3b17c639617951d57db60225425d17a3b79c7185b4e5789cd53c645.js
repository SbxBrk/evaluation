
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 1e-15 + "268435456";
FuzzerInjectionPoint(2);
v2.codePointAt(v2);
FuzzerInjectionPoint(3);