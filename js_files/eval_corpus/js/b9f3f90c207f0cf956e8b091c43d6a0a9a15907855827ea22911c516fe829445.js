
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(3697, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
try { new BigInt64Array(v4, 3697); } catch (e) {}
FuzzerInjectionPoint(3);