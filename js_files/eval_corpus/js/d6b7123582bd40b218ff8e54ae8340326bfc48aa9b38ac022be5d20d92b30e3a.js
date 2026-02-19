
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v2 = new Float32Array(v0);
FuzzerInjectionPoint(3);
    v2.toSorted();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);