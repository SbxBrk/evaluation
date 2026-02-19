
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("string").constructor;
FuzzerInjectionPoint(2);
try { v1.raw(); } catch (e) {}
FuzzerInjectionPoint(3);