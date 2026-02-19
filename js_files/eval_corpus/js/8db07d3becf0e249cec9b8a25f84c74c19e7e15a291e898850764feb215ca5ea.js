
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.maximum = BigUint64Array;
FuzzerInjectionPoint(2);
Symbol.minimum = 5;
FuzzerInjectionPoint(3);
let v3 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(4);
const v4 = v3.constructor;
FuzzerInjectionPoint(5);
try { new v4(Symbol); } catch (e) {}
FuzzerInjectionPoint(6);