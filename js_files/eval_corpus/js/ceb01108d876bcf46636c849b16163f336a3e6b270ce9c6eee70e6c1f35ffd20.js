
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3];
FuzzerInjectionPoint(2);
const v1 = v0.flat(v0);
FuzzerInjectionPoint(3);
({}).constructor.entries(v1);
FuzzerInjectionPoint(4);