
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = (9).constructor;
FuzzerInjectionPoint(2);
t0(9007199254740991n);
FuzzerInjectionPoint(3);