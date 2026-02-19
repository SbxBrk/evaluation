
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v3 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    new DataView(v3, 0, -3);
FuzzerInjectionPoint(4);
} catch(e6) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);