
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(11, { maxByteLength: 3556 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    ({}).constructor.preventExtensions(v6);
FuzzerInjectionPoint(5);
} catch(e10) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);