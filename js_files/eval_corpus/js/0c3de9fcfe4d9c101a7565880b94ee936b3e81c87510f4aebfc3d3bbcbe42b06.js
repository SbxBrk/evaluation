
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.initial = [-11,-4294967295,9,7];
FuzzerInjectionPoint(2);
let v2 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(3);
const v3 = v2.constructor;
FuzzerInjectionPoint(4);
try { new v3(Symbol); } catch (e) {}
FuzzerInjectionPoint(5);