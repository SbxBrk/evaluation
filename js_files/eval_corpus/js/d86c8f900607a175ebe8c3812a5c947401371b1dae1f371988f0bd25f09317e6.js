
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.stringify(JSON, "undefined", "boolean");
FuzzerInjectionPoint(2);