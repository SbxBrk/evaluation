
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = [1000000000000.0,"resizable"];
FuzzerInjectionPoint(2);
t0.length -= -1000000.0;
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);