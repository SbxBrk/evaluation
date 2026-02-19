
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(64);
FuzzerInjectionPoint(2);
for (const v4 in v3) {
FuzzerInjectionPoint(3);
    v3[1000 ** v4];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);