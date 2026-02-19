
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /y(?:ab)/udiy;
FuzzerInjectionPoint(2);
const v1 = v0.toString;
FuzzerInjectionPoint(3);
try { v1(v0, v1); } catch (e) {}
FuzzerInjectionPoint(4);