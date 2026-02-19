
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = [true,true];
FuzzerInjectionPoint(2);
t0.length = 2;
FuzzerInjectionPoint(3);