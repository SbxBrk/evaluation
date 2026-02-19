
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(3517, { maxByteLength: 3517 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v5);
FuzzerInjectionPoint(3);
Object.entries(v6);
FuzzerInjectionPoint(4);