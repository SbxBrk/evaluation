
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(3);
    const v8 = {

        valueOf() {
FuzzerInjectionPoint(5);
            gc({ type: "minor" });
FuzzerInjectionPoint(6);
            const t0 = "dNd";
FuzzerInjectionPoint(7);
            t0[2699094064] -= v0;
FuzzerInjectionPoint(8);
            return v1;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v8.valueOf();
FuzzerInjectionPoint(12);
    v8.valueOf();
FuzzerInjectionPoint(13);
}