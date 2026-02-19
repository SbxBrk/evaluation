
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.stringify(([-15,Date,Set,4294967296]).flat());
FuzzerInjectionPoint(2);