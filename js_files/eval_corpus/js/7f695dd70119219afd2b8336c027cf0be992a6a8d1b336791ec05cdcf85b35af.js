
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.toJSON = [-9.728175917508906e+307,-Infinity,0.0];
FuzzerInjectionPoint(2);
JSON.parse(JSON.stringify(JSON, undefined, 1967440026));
FuzzerInjectionPoint(3);