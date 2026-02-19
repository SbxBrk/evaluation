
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
        try {
FuzzerInjectionPoint(6);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(7);
        t0("2", "MIN_VALUE", v1, "2", "2");
FuzzerInjectionPoint(8);
        } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);