
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = ({}).constructor.freeze(v0);
FuzzerInjectionPoint(3);
v3.concat(v0, v3);
FuzzerInjectionPoint(4);