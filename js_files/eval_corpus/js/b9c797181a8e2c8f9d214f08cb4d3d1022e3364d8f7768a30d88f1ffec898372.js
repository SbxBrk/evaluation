
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 25; v1++) {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        const v9 = {

            toString(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
                this();
FuzzerInjectionPoint(6);
            },

        };
FuzzerInjectionPoint(8);
        try { v9.toString(); } catch (e) {}
FuzzerInjectionPoint(9);
        typeof Symbol === "boolean";
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}