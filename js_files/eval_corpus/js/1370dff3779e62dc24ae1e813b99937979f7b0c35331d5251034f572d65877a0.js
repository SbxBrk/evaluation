
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(257);
FuzzerInjectionPoint(2);
const v3 = { __proto__: Array };
FuzzerInjectionPoint(3);
Math.atanh(v2);
FuzzerInjectionPoint(4);
Math.atanh(0.0);
FuzzerInjectionPoint(5);