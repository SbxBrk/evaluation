
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v5 = {

        valueOf() {
FuzzerInjectionPoint(4);
            try { this(v0, this); } catch (e) {}
FuzzerInjectionPoint(5);
            ("dNd").endsWith("dNd");
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v5.valueOf();
FuzzerInjectionPoint(9);
}