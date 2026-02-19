
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.fromAsync([-1.0]);
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);