
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.WebAssembly.Exception.prototype;
FuzzerInjectionPoint(2);
try { v3.getArg(); } catch (e) {}
FuzzerInjectionPoint(3);