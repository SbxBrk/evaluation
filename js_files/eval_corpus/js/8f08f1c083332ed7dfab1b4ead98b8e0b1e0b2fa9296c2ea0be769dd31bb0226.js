
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(64, { maxByteLength: 1427961924 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
v6.indexOf(-15n);
FuzzerInjectionPoint(4);