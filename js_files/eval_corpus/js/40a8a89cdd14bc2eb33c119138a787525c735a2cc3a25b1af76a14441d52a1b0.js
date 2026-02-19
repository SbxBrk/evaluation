
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /a\bc/udy.toString();
FuzzerInjectionPoint(2);
const v4 = String.fromCodePoint(65536);
FuzzerInjectionPoint(3);
const v7 = Array(17601);
FuzzerInjectionPoint(4);
v7[13546] = v1;
FuzzerInjectionPoint(5);
v7[8697] = v4;
FuzzerInjectionPoint(6);
JSON.stringify(JSON, v7);
FuzzerInjectionPoint(7);
JSON.stringify(v7);
FuzzerInjectionPoint(8);