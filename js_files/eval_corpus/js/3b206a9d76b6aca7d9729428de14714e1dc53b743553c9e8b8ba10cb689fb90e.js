
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.WebAssembly.Module;
FuzzerInjectionPoint(2);
try { v2.exports(this, this, this); } catch (e) {}
FuzzerInjectionPoint(3);