
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Int8Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(5);
const v8 = new Int16Array(v7, Int8Array, f1);
FuzzerInjectionPoint(6);
for (const v9 in v8) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);