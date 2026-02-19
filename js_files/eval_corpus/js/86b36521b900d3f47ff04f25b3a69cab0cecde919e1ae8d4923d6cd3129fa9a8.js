
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(Int16Array, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
for (const v7 in v6) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);