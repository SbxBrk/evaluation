
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
v2.constructor = SyntaxError;
FuzzerInjectionPoint(3);
constructor(v2, v2);
FuzzerInjectionPoint(4);