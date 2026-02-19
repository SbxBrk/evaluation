
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let [i10, i11] = (() => {
FuzzerInjectionPoint(3);
            const v4 = Array();
FuzzerInjectionPoint(4);
            const v5 = [];
FuzzerInjectionPoint(5);
            function f6(a7) {
FuzzerInjectionPoint(6);
                return { [v4]: 1000000.0, ...v5 };
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return [0, 10];
FuzzerInjectionPoint(9);
        })();

        i10;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return 1000000.0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();