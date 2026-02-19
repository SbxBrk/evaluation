
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(2);
v1.transferToFixedLength(ArrayBuffer, v1, v1, ArrayBuffer);
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    new DataView(v1);
FuzzerInjectionPoint(5);
} catch(e5) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);