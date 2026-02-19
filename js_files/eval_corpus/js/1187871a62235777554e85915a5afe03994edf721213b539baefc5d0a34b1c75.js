
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(2);
const v3 = v1.buffer.constructor;
FuzzerInjectionPoint(3);
try { new v3(268435456n); } catch (e) {}
FuzzerInjectionPoint(4);