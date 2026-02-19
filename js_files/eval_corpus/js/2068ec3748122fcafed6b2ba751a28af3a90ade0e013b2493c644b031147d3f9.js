
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(1024);
FuzzerInjectionPoint(2);
const v5 = this.Atomics;
FuzzerInjectionPoint(3);
try { v5.notify(v3, v3, -2n); } catch (e) {}
FuzzerInjectionPoint(4);