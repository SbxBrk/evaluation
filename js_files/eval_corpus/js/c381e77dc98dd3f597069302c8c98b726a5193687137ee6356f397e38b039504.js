
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array(257).unshift(4294967296);
FuzzerInjectionPoint(2);