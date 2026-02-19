
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(4, { maxByteLength: 4 });
FuzzerInjectionPoint(2);
try { new BigUint64Array(v4, 4); } catch (e) {}
FuzzerInjectionPoint(3);