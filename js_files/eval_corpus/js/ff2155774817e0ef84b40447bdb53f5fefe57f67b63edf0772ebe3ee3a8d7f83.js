
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.numberingSystem = Int32Array;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(4);
} catch(e4) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);