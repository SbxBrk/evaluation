
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.WebAssembly.Suspending;
FuzzerInjectionPoint(2);
try { new v2(); } catch (e) {}
FuzzerInjectionPoint(3);