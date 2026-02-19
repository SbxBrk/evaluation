
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try { v4 = WeakSet.every(); } catch (e) {}
FuzzerInjectionPoint(4);
v3[120] = v4;
FuzzerInjectionPoint(5);