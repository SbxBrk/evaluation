
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Atomics;
FuzzerInjectionPoint(2);
try { v1.pause(v1); } catch (e) {}
FuzzerInjectionPoint(3);