
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(9);
FuzzerInjectionPoint(2);
const v4 = Array(9);
FuzzerInjectionPoint(3);
v4[8697] = v2;
FuzzerInjectionPoint(4);
JSON.parse(JSON.stringify(v4));
FuzzerInjectionPoint(5);