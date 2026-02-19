
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1072, { maxByteLength: 1072 });
FuzzerInjectionPoint(2);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
try { Int16Array.from(v7); } catch (e) {}
FuzzerInjectionPoint(4);