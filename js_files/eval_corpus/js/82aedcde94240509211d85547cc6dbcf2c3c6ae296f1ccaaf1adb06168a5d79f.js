
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v4 = Array();
FuzzerInjectionPoint(3);
v4[8697] = v2;
FuzzerInjectionPoint(4);
const v6 = JSON.stringify(v4);
FuzzerInjectionPoint(5);
v6.anchor(v6);
FuzzerInjectionPoint(6);