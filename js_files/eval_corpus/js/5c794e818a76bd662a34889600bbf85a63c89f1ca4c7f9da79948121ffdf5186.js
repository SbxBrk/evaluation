
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 500; v2++) {
FuzzerInjectionPoint(2);
    const v10 = {

        toString(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
            this === "object";
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    const t6 = {};
FuzzerInjectionPoint(8);
    t6.d = 7;
FuzzerInjectionPoint(9);
}