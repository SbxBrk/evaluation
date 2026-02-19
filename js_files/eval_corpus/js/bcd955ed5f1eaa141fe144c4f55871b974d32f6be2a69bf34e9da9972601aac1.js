
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(256, { maxByteLength: 3556 });
FuzzerInjectionPoint(2);
const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(3);
v7.indexOf(-1193172069n);
FuzzerInjectionPoint(4);