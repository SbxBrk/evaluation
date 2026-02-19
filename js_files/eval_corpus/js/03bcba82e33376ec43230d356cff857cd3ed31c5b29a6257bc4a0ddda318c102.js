
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(239);
FuzzerInjectionPoint(2);
JSON.parse(JSON.stringify({ a: v2 }));
FuzzerInjectionPoint(3);