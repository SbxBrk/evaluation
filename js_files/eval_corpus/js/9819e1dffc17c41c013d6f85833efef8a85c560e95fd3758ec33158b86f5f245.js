
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = WebAssembly.JSTag;
FuzzerInjectionPoint(2);
const v1 = v0.constructor;
FuzzerInjectionPoint(3);
try { new v1(); } catch (e) {}
FuzzerInjectionPoint(4);