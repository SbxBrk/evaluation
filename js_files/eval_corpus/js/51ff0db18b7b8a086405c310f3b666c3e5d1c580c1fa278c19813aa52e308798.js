
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ({}).constructor;
FuzzerInjectionPoint(2);
v2.setPrototypeOf(Int16Array, v2);
FuzzerInjectionPoint(3);