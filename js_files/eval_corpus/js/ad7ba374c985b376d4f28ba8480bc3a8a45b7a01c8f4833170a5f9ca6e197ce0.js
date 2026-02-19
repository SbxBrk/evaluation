
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Atomics;
FuzzerInjectionPoint(2);
try { v2.isLockFree(65537n); } catch (e) {}
FuzzerInjectionPoint(3);