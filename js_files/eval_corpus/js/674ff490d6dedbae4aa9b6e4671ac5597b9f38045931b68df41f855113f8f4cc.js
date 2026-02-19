
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new SharedArrayBuffer("1073741825");
FuzzerInjectionPoint(2);