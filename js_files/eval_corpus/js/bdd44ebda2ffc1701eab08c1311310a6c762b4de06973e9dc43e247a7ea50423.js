
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(2);
for (const v3 of v2) {
FuzzerInjectionPoint(3);
    v3 << v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);