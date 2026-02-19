
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v2 = (13n).constructor;
FuzzerInjectionPoint(3);
try { v2.asUintN(v0); } catch (e) {}
FuzzerInjectionPoint(4);