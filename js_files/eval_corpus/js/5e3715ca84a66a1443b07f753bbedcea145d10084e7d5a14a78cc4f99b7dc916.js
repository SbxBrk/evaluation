
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.stringify(String.fromCodePoint(65536)[1]);
FuzzerInjectionPoint(2);