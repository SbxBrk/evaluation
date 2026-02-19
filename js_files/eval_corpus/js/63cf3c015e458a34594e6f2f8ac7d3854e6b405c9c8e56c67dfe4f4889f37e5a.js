
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.toString = Symbol;
FuzzerInjectionPoint(2);
try { this.unescape(Int8Array); } catch (e) {}
FuzzerInjectionPoint(3);