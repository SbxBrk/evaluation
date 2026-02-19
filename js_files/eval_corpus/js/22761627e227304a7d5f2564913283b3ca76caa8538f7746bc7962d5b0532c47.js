
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1752, { maxByteLength: 1752 });
FuzzerInjectionPoint(2);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(1696662985n);
FuzzerInjectionPoint(4);