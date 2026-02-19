
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.isRawJSON(JSON.rawJSON("4294967296"));
FuzzerInjectionPoint(2);