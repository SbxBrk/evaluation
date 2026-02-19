
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(212, { maxByteLength: 212 });
FuzzerInjectionPoint(2);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(3);
v8.includes(36488n, 9007199254740990);
FuzzerInjectionPoint(4);