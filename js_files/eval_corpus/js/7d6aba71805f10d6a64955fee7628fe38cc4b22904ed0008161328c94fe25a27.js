
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.tanh(Array);
FuzzerInjectionPoint(2);
const v3 = Array();
FuzzerInjectionPoint(3);
v3[89] = v2;
FuzzerInjectionPoint(4);
Uint16Array.from(v3);
FuzzerInjectionPoint(5);