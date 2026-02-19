
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.stringify(Array(255), 268435456, 268435456);
FuzzerInjectionPoint(2);