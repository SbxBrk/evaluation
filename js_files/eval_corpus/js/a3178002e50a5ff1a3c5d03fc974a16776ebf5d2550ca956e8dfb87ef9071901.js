
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.from("-51329");
FuzzerInjectionPoint(2);
let {...v13} = WeakSet;
FuzzerInjectionPoint(3);
let v14 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(4);
v14.grow(72);
FuzzerInjectionPoint(5);