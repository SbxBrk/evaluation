
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v2 in "2") {
FuzzerInjectionPoint(3);
        for (let i6 = 0, i7 = 10;

            (() => {
FuzzerInjectionPoint(5);
                i6 / i6;
FuzzerInjectionPoint(6);
                const v10 = 9007199254740990n | 9007199254740990n;
FuzzerInjectionPoint(7);
                v10 % v10;
FuzzerInjectionPoint(8);
                return i6;
FuzzerInjectionPoint(9);
            })();

            ) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        try {
FuzzerInjectionPoint(13);
        } catch(e16) {
FuzzerInjectionPoint(14);
        } finally {
FuzzerInjectionPoint(15);
            try {
FuzzerInjectionPoint(16);
            const t0 = "MIN_VALUE";
FuzzerInjectionPoint(17);
            t0(f0, f0);
FuzzerInjectionPoint(18);
            } catch (e) {}
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return "2";
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();