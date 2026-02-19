
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = new WebAssembly.Memory({ initial: 5, address: 'i32' });
FuzzerInjectionPoint(2);
const v1 = v0.__proto__;
FuzzerInjectionPoint(3);
try { v1.grow(v1, v1, v1, v1, v1); } catch (e) {}
FuzzerInjectionPoint(4);