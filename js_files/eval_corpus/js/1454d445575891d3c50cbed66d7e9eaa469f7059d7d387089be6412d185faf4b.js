
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.toJSON = 0;
FuzzerInjectionPoint(2);
JSON.stringify(JSON, 0.25586201604498693, 0.25586201604498693);
FuzzerInjectionPoint(3);