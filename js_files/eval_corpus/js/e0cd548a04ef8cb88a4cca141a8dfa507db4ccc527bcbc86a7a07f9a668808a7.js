
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(2);
    const v3 = {

        valueOf() {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    typeof v1;
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 10; v5++) {
FuzzerInjectionPoint(8);
        const t7 = 2173;
FuzzerInjectionPoint(9);
        t7["p"] = v5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}