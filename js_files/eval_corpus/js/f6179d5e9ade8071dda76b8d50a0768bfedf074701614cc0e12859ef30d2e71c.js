
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer();
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    new DataView(v2, 255);
FuzzerInjectionPoint(4);
} catch(e5) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);