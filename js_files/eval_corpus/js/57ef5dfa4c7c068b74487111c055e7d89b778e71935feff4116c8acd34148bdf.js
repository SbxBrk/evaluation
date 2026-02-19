
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?=a){0,10}a/msy;
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(9, { maxByteLength: 1024 });
FuzzerInjectionPoint(3);
const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(4);
v7.includes(v0);
FuzzerInjectionPoint(5);