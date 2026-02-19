
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ({}).constructor;
FuzzerInjectionPoint(2);
const v3 = t0(5322n);
FuzzerInjectionPoint(3);
try { v3.constructor(); } catch (e) {}
FuzzerInjectionPoint(4);