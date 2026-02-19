
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.setFlushDenormals;
FuzzerInjectionPoint(2);
t0(false);
FuzzerInjectionPoint(3);