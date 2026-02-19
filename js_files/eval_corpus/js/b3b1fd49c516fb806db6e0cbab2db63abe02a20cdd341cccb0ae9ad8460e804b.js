
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(9, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(2);
const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(-12507n);
FuzzerInjectionPoint(4);