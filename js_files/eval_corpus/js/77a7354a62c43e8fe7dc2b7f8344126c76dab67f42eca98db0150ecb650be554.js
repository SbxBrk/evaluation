
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date.now();
FuzzerInjectionPoint(2);
let v2 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(3);
try { v2.grow(v1); } catch (e) {}
FuzzerInjectionPoint(4);