
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.maximum = 3220;

Symbol.shared = 4;

Symbol.minimum = 5;

let v4 = new WebAssembly.Memory({ initial: 6, address: 'i32' });

const t4 = v4.constructor;

const v6 = new t4(Symbol);

v6.buffer.byteLength;