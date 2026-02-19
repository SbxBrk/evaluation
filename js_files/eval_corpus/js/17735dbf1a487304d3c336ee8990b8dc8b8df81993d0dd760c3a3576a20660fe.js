
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1120568281,44190,-10651,97612563,4294967295,8,-1014108854,4];
FuzzerInjectionPoint(2);
try { v1.findLastIndex(false); } catch (e) {}
FuzzerInjectionPoint(3);