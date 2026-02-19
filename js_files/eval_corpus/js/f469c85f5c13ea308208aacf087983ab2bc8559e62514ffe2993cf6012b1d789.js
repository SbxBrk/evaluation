
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /a\bc/udy;
FuzzerInjectionPoint(2);
v1.toString = Date;
FuzzerInjectionPoint(3);
const v2 = v1.toString();
FuzzerInjectionPoint(4);
const v5 = String.fromCodePoint(65536);
FuzzerInjectionPoint(5);
const v8 = Array(17601);
FuzzerInjectionPoint(6);
v8[13546] = v2;
FuzzerInjectionPoint(7);
v8[8697] = v5;
FuzzerInjectionPoint(8);
JSON.stringify(v8);
FuzzerInjectionPoint(9);