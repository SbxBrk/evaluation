
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v7 = 0; v7 < 100; v7++) {
FuzzerInjectionPoint(2);
    const v13 = {

        valueOf() {
FuzzerInjectionPoint(4);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(5);
            function f11() {
FuzzerInjectionPoint(6);
                return f11;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f11();
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    typeof v7 === "number";
FuzzerInjectionPoint(12);
    for (let v17 = 0; v17 < 10; v17++) {
FuzzerInjectionPoint(13);
        const t12 = 2853;
FuzzerInjectionPoint(14);
        t12["p" + v17] = v17;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v13.valueOf();
FuzzerInjectionPoint(17);
}