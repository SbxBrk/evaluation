
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new SharedArrayBuffer(SharedArrayBuffer);
FuzzerInjectionPoint(2);
try { new BigInt64Array(v1, 1); } catch (e) {}
FuzzerInjectionPoint(3);