
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(5);
FuzzerInjectionPoint(2);
const v4 = ({}).constructor;
FuzzerInjectionPoint(3);
v4.seal(v2);
FuzzerInjectionPoint(4);
v4.freeze(v2);
FuzzerInjectionPoint(5);