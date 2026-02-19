
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([]).push;
FuzzerInjectionPoint(2);
try { v1.call(v1); } catch (e) {}
FuzzerInjectionPoint(3);