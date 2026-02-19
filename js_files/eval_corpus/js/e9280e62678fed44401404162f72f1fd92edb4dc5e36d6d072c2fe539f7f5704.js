
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
try { v7.set(Date); } catch (e) {}
FuzzerInjectionPoint(4);