
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (13n).constructor;
FuzzerInjectionPoint(2);
v2.asIntN(v2, 10n);
FuzzerInjectionPoint(3);