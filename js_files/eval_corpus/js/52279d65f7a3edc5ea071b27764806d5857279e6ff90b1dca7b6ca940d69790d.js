
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(2);
for (const v5 of v3) {
FuzzerInjectionPoint(3);
    const t2 = "function";
FuzzerInjectionPoint(4);
    const v6 = delete t2[1];
FuzzerInjectionPoint(5);
    !(v6 | v6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);