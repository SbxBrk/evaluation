
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f1 | Uint8Array;
FuzzerInjectionPoint(5);
const v7 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(6);
const v8 = new Uint8Array(v7);
FuzzerInjectionPoint(7);
v8.lastIndexOf(v2);
FuzzerInjectionPoint(8);