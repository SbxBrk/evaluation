
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.WebAssembly.Suspending;
FuzzerInjectionPoint(2);
try { new v3(-1000000.0); } catch (e) {}
FuzzerInjectionPoint(3);