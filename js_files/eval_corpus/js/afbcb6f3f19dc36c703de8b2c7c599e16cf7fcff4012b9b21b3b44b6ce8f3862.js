
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v5 = Array(17601);
FuzzerInjectionPoint(3);
v5.fill(65536);
FuzzerInjectionPoint(4);
v5[8697] = v2;
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify(v5));
FuzzerInjectionPoint(6);