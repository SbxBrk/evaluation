
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2147483649,4,4294967296,-58591,7,-1,-21378,255,-4294967295];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(127);
FuzzerInjectionPoint(3);
v3.toSorted(v3.set(v1));
FuzzerInjectionPoint(4);