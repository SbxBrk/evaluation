
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 13;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = String.fromCodePoint(v0);
FuzzerInjectionPoint(4);
const v5 = Array();
FuzzerInjectionPoint(5);
v5[8697] = v3;
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(v5));
FuzzerInjectionPoint(7);