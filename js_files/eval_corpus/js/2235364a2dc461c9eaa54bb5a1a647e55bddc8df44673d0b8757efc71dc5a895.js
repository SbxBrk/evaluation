
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Int8Array,Int8Array];
FuzzerInjectionPoint(2);
const v3 = ({}).constructor;
FuzzerInjectionPoint(3);
v3.freeze(v1);
FuzzerInjectionPoint(4);
v3.entries(v1);
FuzzerInjectionPoint(5);