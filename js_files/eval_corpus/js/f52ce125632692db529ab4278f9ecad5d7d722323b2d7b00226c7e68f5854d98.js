
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
const v2 = v1.groupEnd(v1);
FuzzerInjectionPoint(3);
try { v1.assert(v2); } catch (e) {}
FuzzerInjectionPoint(4);