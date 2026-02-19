
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Int8Array,Int8Array];
FuzzerInjectionPoint(2);
v2[2] = 7;
FuzzerInjectionPoint(3);
const v4 = ({}).constructor;
FuzzerInjectionPoint(4);
v4.freeze(v2);
FuzzerInjectionPoint(5);
v4.entries(v2);
FuzzerInjectionPoint(6);