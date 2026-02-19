
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (-268435456n).__proto__;
FuzzerInjectionPoint(2);
try { v1.valueOf(); } catch (e) {}
FuzzerInjectionPoint(3);