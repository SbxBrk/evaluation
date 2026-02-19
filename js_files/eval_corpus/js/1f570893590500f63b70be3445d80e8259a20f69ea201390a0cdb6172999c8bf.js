
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v1 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(3);
v1.grow(v0);
FuzzerInjectionPoint(4);