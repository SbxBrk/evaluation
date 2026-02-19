
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = Array(65537);
FuzzerInjectionPoint(2);
t0.length %= ("boolean").length;
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);