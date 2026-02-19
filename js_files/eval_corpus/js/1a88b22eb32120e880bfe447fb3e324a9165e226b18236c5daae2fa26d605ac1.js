
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = (13n).constructor;
FuzzerInjectionPoint(2);
t0(13n);
FuzzerInjectionPoint(3);