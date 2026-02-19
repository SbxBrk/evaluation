
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;
FuzzerInjectionPoint(2);
try { v1.LeafInterfaceType(v1, v1, v1, v1, d8); } catch (e) {}
FuzzerInjectionPoint(3);