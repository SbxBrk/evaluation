
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 13;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v2 = v0--;
FuzzerInjectionPoint(4);
const v4 = String.fromCodePoint(v0);
FuzzerInjectionPoint(5);
const v6 = Array(v2);
FuzzerInjectionPoint(6);
v6[8697] = v4;
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(v6));
FuzzerInjectionPoint(8);