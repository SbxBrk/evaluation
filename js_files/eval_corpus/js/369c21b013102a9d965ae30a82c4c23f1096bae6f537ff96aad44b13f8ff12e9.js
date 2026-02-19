
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toStringTag;
FuzzerInjectionPoint(2);
const v3 = this.console;
FuzzerInjectionPoint(3);
const v4 = v3.groupEnd(v3);
FuzzerInjectionPoint(4);
try { v3.assert(v4, v1); } catch (e) {}
FuzzerInjectionPoint(5);