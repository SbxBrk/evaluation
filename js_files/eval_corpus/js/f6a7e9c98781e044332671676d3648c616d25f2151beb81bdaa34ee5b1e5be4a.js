
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array);
FuzzerInjectionPoint(2);
const v3 = this.Atomics;
FuzzerInjectionPoint(3);
try { v3.waitAsync(v1); } catch (e) {}
FuzzerInjectionPoint(4);