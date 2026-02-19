
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1072, { maxByteLength: 1072 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(3);
try { Float64Array.from(v6); } catch (e) {}
FuzzerInjectionPoint(4);