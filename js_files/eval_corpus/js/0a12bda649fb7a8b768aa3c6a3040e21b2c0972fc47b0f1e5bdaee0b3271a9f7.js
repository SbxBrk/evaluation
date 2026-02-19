
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
try { new v2(); } catch (e) {}
FuzzerInjectionPoint(4);
try { v1.grow(724637.1538278793); } catch (e) {}
FuzzerInjectionPoint(5);