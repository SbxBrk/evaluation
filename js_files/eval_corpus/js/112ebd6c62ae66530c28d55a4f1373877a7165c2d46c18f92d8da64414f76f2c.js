
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    v3.setUint16(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(5);
} catch(e5) {
FuzzerInjectionPoint(6);
    e5.stack;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);