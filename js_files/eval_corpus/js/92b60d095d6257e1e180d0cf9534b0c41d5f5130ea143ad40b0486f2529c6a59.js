
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v6 = Array(17601, 129, 65536);
FuzzerInjectionPoint(3);
v6[3] = v3;
FuzzerInjectionPoint(4);
JSON.stringify(v6);
FuzzerInjectionPoint(5);