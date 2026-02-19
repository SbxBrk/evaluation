
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 3556 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(11, v2);
FuzzerInjectionPoint(3);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(4);
v6.toLocaleString(v2, ArrayBuffer);
FuzzerInjectionPoint(5);