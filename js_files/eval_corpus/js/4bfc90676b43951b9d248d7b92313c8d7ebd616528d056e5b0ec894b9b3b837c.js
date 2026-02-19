
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.stringify({ maxByteLength: 9, type: "P" });
FuzzerInjectionPoint(2);