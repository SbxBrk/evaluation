
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(2);
const v1 = v0.buffer;
FuzzerInjectionPoint(3);
try { v1.transfer(v1); } catch (e) {}
FuzzerInjectionPoint(4);