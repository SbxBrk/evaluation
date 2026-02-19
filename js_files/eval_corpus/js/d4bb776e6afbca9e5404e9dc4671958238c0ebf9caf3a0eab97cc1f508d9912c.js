
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v2 = v1.fromCodePoint("63515");
FuzzerInjectionPoint(3);
const v3 = v2.blink(v1, v1, v1, v2, v2);
FuzzerInjectionPoint(4);
v3.blink().search(v3);
FuzzerInjectionPoint(5);