
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
eval("");
FuzzerInjectionPoint(2);
new Int16Array();
FuzzerInjectionPoint(3);