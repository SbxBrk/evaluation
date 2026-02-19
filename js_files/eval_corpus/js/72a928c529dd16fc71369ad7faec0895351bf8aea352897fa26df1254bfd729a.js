
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in "2") {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    } catch(e3) {
FuzzerInjectionPoint(4);
    } finally {
FuzzerInjectionPoint(5);
        let v4;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(8);
        v4 = t0("2", v1, v1, "MIN_VALUE");
FuzzerInjectionPoint(9);
        } catch (e) {}
FuzzerInjectionPoint(10);
        v4 ?? v4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);