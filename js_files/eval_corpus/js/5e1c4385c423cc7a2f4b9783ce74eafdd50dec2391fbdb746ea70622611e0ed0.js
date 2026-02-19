
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v2 in "2") {
FuzzerInjectionPoint(3);
        for (let i5 = 0, i6 = 10;

            (() => {
FuzzerInjectionPoint(5);
                const v7 = i5 / i6;
FuzzerInjectionPoint(6);
                for (const v9 in "2") {
FuzzerInjectionPoint(7);
                    try {
FuzzerInjectionPoint(8);
                    const t0 = "MIN_VALUE";
FuzzerInjectionPoint(9);
                    t0();
FuzzerInjectionPoint(10);
                    } catch (e) {}
FuzzerInjectionPoint(11);
                    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(12);
                    }
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                return v7;
FuzzerInjectionPoint(15);
            })();

            ) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();