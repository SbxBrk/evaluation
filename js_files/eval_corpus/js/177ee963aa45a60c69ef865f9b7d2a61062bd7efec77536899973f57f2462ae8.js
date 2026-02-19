
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 25; v0++) {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 25; v1++) {
FuzzerInjectionPoint(3);
        const v3 = this.setTimeout;
FuzzerInjectionPoint(4);
        v3(v3);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);