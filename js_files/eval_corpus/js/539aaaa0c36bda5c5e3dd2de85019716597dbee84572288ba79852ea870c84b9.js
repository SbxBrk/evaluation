
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.WebAssembly;
FuzzerInjectionPoint(2);
try { v1.promising(); } catch (e) {}
FuzzerInjectionPoint(3);