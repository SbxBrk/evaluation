
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [47299,11832,7];
FuzzerInjectionPoint(2);
const v3 = String.fromCodePoint(65536);
FuzzerInjectionPoint(3);
const v6 = Array(17601);
FuzzerInjectionPoint(4);
v6[12099] = v0;
FuzzerInjectionPoint(5);
v6[8697] = v3;
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(v6));
FuzzerInjectionPoint(7);