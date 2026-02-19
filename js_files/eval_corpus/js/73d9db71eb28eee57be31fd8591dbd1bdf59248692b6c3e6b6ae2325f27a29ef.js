
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = new BigInt64Array(v1.subarray(), BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(3);
v3.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(4);