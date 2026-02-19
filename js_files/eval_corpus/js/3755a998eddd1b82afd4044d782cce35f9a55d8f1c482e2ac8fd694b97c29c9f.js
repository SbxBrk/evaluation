
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
Int8Array.__proto__ = v1.buffer;
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    new SharedArrayBuffer(229, Int8Array);
FuzzerInjectionPoint(5);
} catch(e7) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);