
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [16,-4294967295];
FuzzerInjectionPoint(2);
v1[40] ^= Math;
FuzzerInjectionPoint(3);
({}).constructor.preventExtensions(v1);
FuzzerInjectionPoint(4);