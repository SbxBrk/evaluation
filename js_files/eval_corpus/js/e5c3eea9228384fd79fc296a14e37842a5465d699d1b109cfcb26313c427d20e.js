
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[4116849948] /= -7;
FuzzerInjectionPoint(3);
const v3 = ([-7,-7]).forEach;
FuzzerInjectionPoint(4);
try { v3.apply(v0, v0); } catch (e) {}
FuzzerInjectionPoint(5);