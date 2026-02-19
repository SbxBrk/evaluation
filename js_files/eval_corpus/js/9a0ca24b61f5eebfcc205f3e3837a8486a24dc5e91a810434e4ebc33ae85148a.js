
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(64);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(1752, { maxByteLength: 1752 });
FuzzerInjectionPoint(3);
const v8 = new BigUint64Array(v7);
FuzzerInjectionPoint(4);
v8.set(v2);
FuzzerInjectionPoint(5);