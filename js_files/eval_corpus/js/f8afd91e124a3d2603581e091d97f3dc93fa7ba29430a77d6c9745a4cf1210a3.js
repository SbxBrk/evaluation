
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = ({}).constructor;
FuzzerInjectionPoint(3);
v2.preventExtensions(v0);
FuzzerInjectionPoint(4);
v2.create(v2, v0);
FuzzerInjectionPoint(5);
v2.freeze(v0);
FuzzerInjectionPoint(6);