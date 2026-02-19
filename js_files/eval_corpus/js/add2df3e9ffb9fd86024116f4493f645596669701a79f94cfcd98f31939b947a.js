
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = WebAssembly.JSTag;
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
try { v1.type(v1, v1, v1, v1, v1); } catch (e) {}
FuzzerInjectionPoint(4);