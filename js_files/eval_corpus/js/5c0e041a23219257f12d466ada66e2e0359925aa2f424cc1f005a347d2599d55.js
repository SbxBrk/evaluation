
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (const v3 in "2") {
FuzzerInjectionPoint(3);
        for (let i7 = 0, i8 = 10;

            (() => {
FuzzerInjectionPoint(5);
                i7 / i7;
FuzzerInjectionPoint(6);
                const v11 = 9007199254740990n | 9007199254740990n;
FuzzerInjectionPoint(7);
                v11 % v11;
FuzzerInjectionPoint(8);
                return i7;
FuzzerInjectionPoint(9);
            })();

            ) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        for (const v17 of "MIN_VALUE") {
FuzzerInjectionPoint(13);
            try {
FuzzerInjectionPoint(14);
                WeakMap();
FuzzerInjectionPoint(15);
            } catch(e19) {
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return "2";
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();