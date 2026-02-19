
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(13);
FuzzerInjectionPoint(2);
JSON.stringify(Array(13)).match(v2);
FuzzerInjectionPoint(3);