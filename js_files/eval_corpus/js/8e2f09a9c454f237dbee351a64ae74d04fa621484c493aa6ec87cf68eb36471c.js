
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { c: 1024, [-1]: -2147483649 };
FuzzerInjectionPoint(2);
JSON.toJSON = v2;
FuzzerInjectionPoint(3);
JSON.parse(JSON.stringify(JSON, v2, 1967440026));
FuzzerInjectionPoint(4);