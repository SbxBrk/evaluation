
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1024, 1024, 1024);
FuzzerInjectionPoint(2);
const v4 = this.Atomics;
FuzzerInjectionPoint(3);
try { v4.notify(v2, 1024); } catch (e) {}
FuzzerInjectionPoint(4);