
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(257);
FuzzerInjectionPoint(2);
const v4 = ({}).constructor;
FuzzerInjectionPoint(3);
v4.assign(v4, v2);
FuzzerInjectionPoint(4);