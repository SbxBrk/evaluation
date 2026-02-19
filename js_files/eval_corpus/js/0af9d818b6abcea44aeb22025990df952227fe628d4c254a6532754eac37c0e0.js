
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[4294967295];
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);