
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("undefined").repeat("undefined");
FuzzerInjectionPoint(2);
const v2 = { ...v1 };
FuzzerInjectionPoint(3);