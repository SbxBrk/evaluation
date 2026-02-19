
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(212, { maxByteLength: 212 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
try { Uint16Array.from(v6); } catch (e) {}
FuzzerInjectionPoint(4);