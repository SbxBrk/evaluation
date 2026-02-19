
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(8, { maxByteLength: 127 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
new BigUint64Array(v6);
FuzzerInjectionPoint(4);
for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);