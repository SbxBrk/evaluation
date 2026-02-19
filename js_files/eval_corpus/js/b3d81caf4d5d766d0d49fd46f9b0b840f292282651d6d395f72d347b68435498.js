
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.console;
FuzzerInjectionPoint(2);
v2.toString = Symbol;
FuzzerInjectionPoint(3);
try { v2.debug(v2); } catch (e) {}
FuzzerInjectionPoint(4);