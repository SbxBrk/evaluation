
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i3 = 15, i4 = 0;

        (() => {
FuzzerInjectionPoint(4);
            const v5 = i4 % i4;
FuzzerInjectionPoint(5);
            i3 !== i3;
FuzzerInjectionPoint(6);
            return v5;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return 15;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();