
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc({ execution: "async", type: "minor" });

Symbol.maximum = 3220;

Symbol.shared = 4;

Symbol.minimum = 5;

let v10 = new WebAssembly.Memory({ initial: 6, address: 'i32' });

const t5 = v10.constructor;

const v12 = new t5(Symbol);

v12.grow(4);