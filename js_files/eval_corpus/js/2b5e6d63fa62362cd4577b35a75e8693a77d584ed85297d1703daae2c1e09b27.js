
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v2 = new ArrayBuffer();
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    new DataView(v2, v0);
FuzzerInjectionPoint(5);
} catch(e5) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);