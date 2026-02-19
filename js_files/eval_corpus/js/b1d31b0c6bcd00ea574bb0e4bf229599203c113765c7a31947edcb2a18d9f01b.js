
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.toJSON = [9,9,Array(),9];
FuzzerInjectionPoint(2);
JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(3);