
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = v1.toJSON();
FuzzerInjectionPoint(3);
v2.blink().match(v2);
FuzzerInjectionPoint(4);