
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.toJSON = "undefined";
FuzzerInjectionPoint(2);
JSON.stringify(JSON.stringify(JSON, "undefined", "boolean"));
FuzzerInjectionPoint(3);