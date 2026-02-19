
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
    v6.slice(Math);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);