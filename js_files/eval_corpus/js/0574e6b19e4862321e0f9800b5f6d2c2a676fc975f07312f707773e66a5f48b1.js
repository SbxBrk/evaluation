
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new ArrayBuffer(3138881235, { maxByteLength: 3138881235 });
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(v3);
FuzzerInjectionPoint(3);
try { JSON.stringify(v5); } catch (e) {}
FuzzerInjectionPoint(4);