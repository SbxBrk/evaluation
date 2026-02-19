
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 4294967297n ^ 4294967297n;
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(212, { maxByteLength: 212 });
FuzzerInjectionPoint(3);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(4);
v8.includes(v1);
FuzzerInjectionPoint(5);