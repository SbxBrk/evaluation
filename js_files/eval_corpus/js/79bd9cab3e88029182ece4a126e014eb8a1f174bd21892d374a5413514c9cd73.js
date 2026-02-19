
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v2 = v1.fromCodePoint("63515");
FuzzerInjectionPoint(3);
v2[0];
FuzzerInjectionPoint(4);
v2.fixed(v1);
FuzzerInjectionPoint(5);