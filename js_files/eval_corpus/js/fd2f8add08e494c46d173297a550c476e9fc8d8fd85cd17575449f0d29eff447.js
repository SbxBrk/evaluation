
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    new DataView(v2, -2);
FuzzerInjectionPoint(4);
} catch(e5) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);