
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new String(String);
FuzzerInjectionPoint(2);
const v4 = String.fromCodePoint(65536);
FuzzerInjectionPoint(3);
const v7 = Array(17601);
FuzzerInjectionPoint(4);
v7[11863] = v3;
FuzzerInjectionPoint(5);
v7[8697] = v4;
FuzzerInjectionPoint(6);
JSON.stringify(3.0, v7);
FuzzerInjectionPoint(7);
JSON.stringify(v7);
FuzzerInjectionPoint(8);